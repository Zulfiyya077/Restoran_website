"use client";

import { AnimatePresence, animate, motion, useAnimationFrame, useIsPresent, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { LoaderCircle, X } from 'lucide-react';
import Image, { getImageProps } from 'next/image';
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import { dishLayers, plate, type DishLayer } from '@/lib/dish-layers';
import { cn } from '@/lib/utils';

// All lengths are stage units, turned into pixels by the CSS variable --u.
const SPREAD = 900;
const ASSEMBLED_SCALE = 1.25;
const INTRO_DELAY = 0.5;
const STAGGER = 0.08;
const LOOK_DOWN = 20;
const ORBIT = 11;
const ORBIT_MS = 1400;
const TILT_X = 6;
const TILT_Y = 9;
const Z_STEP = 82;

const u = (units: number) => `calc(var(--u) * ${units})`;

type View = {
    dish: string;
    failed: boolean;
    exploded: boolean;
    /** True until the first Yığ/Ayır press: the assembled dish is held for a beat before it opens. */
    intro: boolean;
    active: number | null;
};

type Props = {
    selected: string;
    fallbackImage: string;
    onClose: () => void;
};

const imageProps = ({ image, width, height }: Pick<DishLayer, 'image' | 'width' | 'height'>) => ({
    src: image,
    width,
    height,
    sizes: `(orientation: portrait) ${Math.round(width / 10)}vw, ${Math.round(width / 13)}vh`,
    loading: 'eager' as const,
});

async function loadDish(dish: string) {
    await Promise.all([plate, ...dishLayers[dish]].map((layer) => {
        const { props } = getImageProps({ ...imageProps(layer), alt: '' });
        const img = new window.Image();
        img.sizes = props.sizes ?? '';
        img.srcset = props.srcSet ?? '';
        img.src = props.src;
        return img.decode();
    }));
}

export default function DishExplorer({ selected, fallbackImage, onClose }: Props) {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const [view, setView] = useState<View | null>(null);

    useEffect(() => {
        const dialog = dialogRef.current;
        const { overflow } = document.body.style;
        document.body.style.overflow = 'hidden';
        if (!dialog) {
            return () => { document.body.style.overflow = overflow; };
        }
        if (!dialog.open) dialog.showModal();
        const closeOnBackdrop = (event: MouseEvent) => {
            if (event.target === dialog) dialog.close();
        };
        dialog.addEventListener('click', closeOnBackdrop);
        return () => {
            document.body.style.overflow = overflow;
            dialog.removeEventListener('click', closeOnBackdrop);
        };
    }, []);

    useEffect(() => {
        let stale = false;
        const show = (failed: boolean) => {
            if (!stale) setView({ dish: selected, failed, exploded: true, intro: true, active: null });
        };
        loadDish(selected).then(() => show(false), () => show(true));
        return () => { stale = true; };
    }, [selected]);

    const loading = view?.dish !== selected;
    const layers = view && dishLayers[view.dish];
    const activeLayer = view?.active != null ? layers?.[view.active] : undefined;

    const toggle = () => setView((v) => v && { ...v, exploded: !v.exploded, intro: false, active: null });
    const activate = (active: number) => setView((v) => v && { ...v, active });

    return (
        <dialog
            ref={dialogRef}
            onClose={onClose}
            aria-labelledby="dish-explorer-title"
            aria-modal="true"
            className="m-auto w-[min(96vw,72rem)] max-h-[92dvh] max-w-none overflow-hidden rounded-[1.75rem] border border-quzetti-gold/20 bg-[#14110e] bg-[radial-gradient(60%_50%_at_50%_55%,#3a322a,#14110e)] p-0 text-white shadow-[0_30px_80px_rgba(0,0,0,0.55)] open:flex open:flex-col"
        >
            <div className="relative flex max-h-[92dvh] min-h-[min(88dvh,52rem)] flex-col">
                <button
                    type="button"
                    onClick={() => dialogRef.current?.close()}
                    aria-label="Bağla"
                    className="absolute right-4 top-4 z-20 grid size-11 place-items-center rounded-full border border-quzetti-gold/40 text-quzetti-gold transition-colors hover:bg-quzetti-gold/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-quzetti-gold-light"
                >
                    <X size={20} aria-hidden />
                </button>

                <header className="relative z-10 px-5 pt-5 sm:px-8 sm:pt-6">
                    <h2 id="dish-explorer-title" className="pr-14 font-serif text-[clamp(1.4rem,min(5.2vh,6.5vw),2.4rem)] font-semibold leading-tight text-quzetti-gold-light">
                        {selected}
                    </h2>
                    <p className="text-xs text-white/60 lg:text-sm">Demo: şəkil və tərkib nümunədir</p>
                </header>

                <div className="relative min-h-[320px] flex-1">
                    <AnimatePresence>
                        {view && layers && (
                            <motion.div
                                key={view.dish}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.35 }}
                                className="absolute inset-0 [container-type:size]"
                            >
                                {view.failed
                                    ? <Fallback image={fallbackImage} dish={view.dish} layers={layers} />
                                    : <Stage view={view} layers={layers} onActivate={activate} onToggle={toggle} />}
                            </motion.div>
                        )}
                    </AnimatePresence>
                    {!view && <LoaderCircle aria-hidden className="absolute left-1/2 top-1/2 -ml-5 size-10 animate-spin text-quzetti-gold" />}
                </div>

                <footer className="relative z-10 flex items-center justify-between gap-4 px-5 pb-5 sm:px-8 sm:pb-6">
                    <p aria-live="polite" className="min-h-12 content-center text-sm leading-snug text-white/80 lg:text-base">
                        {loading ? "Yüklənir…" : activeLayer ? (
                            <>
                                <strong className="block font-semibold text-quzetti-gold">{activeLayer.name}</strong>
                                {activeLayer.description}
                            </>
                        ) : view.failed ? "Qatların şəkli yüklənmədi."
                            : view.exploded ? "Təsviri görmək üçün qata və ya ada toxunun."
                                : "Yeməyi yenidən qatlara ayıra bilərsiniz."}
                    </p>
                    {view && !view.failed && (
                        <button
                            type="button"
                            onClick={toggle}
                            className="min-h-12 min-w-24 shrink-0 rounded-full bg-quzetti-gold px-6 font-medium text-[#1d2b27] transition-colors hover:bg-quzetti-gold-light focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-quzetti-gold-light"
                        >
                            {view.exploded ? "Yığ" : "Ayır"}
                        </button>
                    )}
                </footer>
            </div>
        </dialog>
    );
}

type StageProps = {
    view: View;
    layers: DishLayer[];
    onActivate: (index: number) => void;
    onToggle: () => void;
};

/**
 * Everything hangs off one point, the centre of the plate. --u is the largest unit
 * that fits both the height and the width next to the names, so nothing is measured in JS.
 */
function Stage({ view, layers, onActivate, onToggle }: StageProps) {
    const reduced = useReducedMotion() ?? false;
    const isPresent = useIsPresent();
    const { exploded, intro, active } = view;
    const gap = SPREAD / layers.length;
    const plateHalf = plate.height / 2;
    const top = Math.max(...layers.map((l, i) => l.bottom + gap * (i + 1) + l.height));
    const assembledTop = Math.max(...layers.map((l) => l.bottom + l.height));
    const half = Math.max(...layers.map((l) => l.width)) / 2;
    const units = { '--total': top + plateHalf, '--half': half, '--rise': (top - plateHalf) / 2 } as CSSProperties;

    // Separating starts with the top layer, reassembling with the bottom one.
    const layerDelay = (i: number) => (intro ? INTRO_DELAY : 0) + STAGGER * (exploded ? layers.length - 1 - i : i);

    // Assembled, the dish moves to the middle of the stage and grows a little. That move keeps
    // step with the top layer, otherwise the layer would fly out above the stage.
    const spread = useSpread(exploded, layerDelay(layers.length - 1), reduced);
    const lift = (top - plateHalf) / 2 - ASSEMBLED_SCALE * (assembledTop - plateHalf) / 2;
    const transform = useTransform(spread, (v) => {
        const rest = 1 - v;
        return `translate(calc((50cqw - var(--cx)) * ${rest}), calc(var(--u) * ${-lift * rest})) scale(${1 + (ASSEMBLED_SCALE - 1) * rest})`;
    });
    const lookDown = useTransform(spread, (v) => (reduced ? 0 : v * LOOK_DOWN));
    const orbitY = useOrbit(exploded, reduced);
    const { tiltX, tiltY, onPointerMove, onPointerLeave, onPointerUp } = usePointerTilt(exploded, reduced);
    const rotateX = useTransform([lookDown, tiltX], ([look, tilt]: number[]) => look + tilt);
    const rotateY = useTransform([orbitY, tiltY], ([orbit, tilt]: number[]) => orbit + tilt);

    return (
        <div
            inert={!isPresent}
            style={units}
            onPointerMove={onPointerMove}
            onPointerLeave={onPointerLeave}
            onPointerUp={onPointerUp}
            className={cn(
                "dish-explorer-scene absolute inset-0 [--names:138px] [--line:10px]",
                "[--u:min(100cqh/var(--total),(100cqw-var(--names))/(480+var(--half)))]",
                "[--cx:calc((100cqw-var(--names)-(480+var(--half))*var(--u))/2+480*var(--u)+6px)]",
                "md:[--names:206px] md:[--line:36px] landscape:[--names:190px] landscape:[--line:28px] lg:landscape:[--line:60px] lg:landscape:[--names:250px]",
                "md:[--u:min(100cqh/var(--total),(50cqw-var(--names))/var(--half),46cqw/480)] md:[--cx:50cqw]",
                "landscape:[--u:min(100cqh/var(--total),(50cqw-var(--names))/var(--half),25cqw/480)] landscape:[--cx:50cqw]"
            )}
        >
            <motion.div
                style={{ transform, left: 'var(--cx)', top: 'calc(50cqh + var(--u) * var(--rise))' }}
                className="dish-explorer-anchor absolute size-0 will-change-transform"
            >
                <motion.div
                    style={{ rotateX, rotateY }}
                    className="dish-explorer-stack absolute size-0 will-change-transform"
                >
                    <Image
                        {...imageProps(plate)}
                        alt=""
                        decoding="sync"
                        draggable={false}
                        className="absolute max-w-none select-none"
                        style={{ width: u(plate.width), height: u(plate.height), left: u(-plate.width / 2), top: u(-plateHalf) }}
                    />
                    {layers.map((layer, i) => (
                        <Layer
                            key={layer.name}
                            layer={layer}
                            offset={gap * (i + 1) / layer.height * 100}
                            depth={reduced ? 0 : Z_STEP * (i + 1)}
                            delay={layerDelay(i)}
                            phase={i}
                            exploded={exploded}
                            active={active === i}
                            reduced={reduced}
                            onHover={() => exploded && onActivate(i)}
                            onPress={() => exploded ? onActivate(i) : onToggle()}
                        />
                    ))}
                    <ul aria-label="Tərkibi">
                        {layers.map((layer, i) => {
                            const isActive = active === i;
                            const centre = layer.bottom + gap * (i + 1) + layer.height * 0.52;
                            const delay = reduced ? 0 : 0.3 + layerDelay(i);
                            return (
                                <li
                                    key={layer.name}
                                    style={{ bottom: u(centre), transitionDelay: exploded ? `${delay}s` : '0s' }}
                                    className={cn("absolute left-0 h-0 transition-[opacity,visibility] duration-300 starting:opacity-0", !exploded && "invisible opacity-0 duration-150")}
                                >
                                    <span
                                        aria-hidden
                                        style={{ left: `calc(${u(layer.width / 2)} + 4px)`, width: `calc(${u(half - layer.width / 2)} + var(--line))` }}
                                        className={cn("absolute h-px transition-colors", isActive ? "bg-quzetti-gold" : "bg-white/15")}
                                    />
                                    <button
                                        type="button"
                                        aria-pressed={isActive}
                                        onClick={() => onActivate(i)}
                                        onFocus={() => onActivate(i)}
                                        onPointerMove={(e) => e.pointerType === 'mouse' && onActivate(i)}
                                        style={{ left: `calc(${u(half)} + var(--line) + 4px)` }}
                                        className={cn(
                                            "absolute -top-[22px] flex min-h-11 w-max max-w-[116px] items-center rounded-lg px-1.5 text-left text-[13px] font-medium leading-tight transition-colors md:max-w-none md:text-base landscape:max-w-none lg:text-lg focus-visible:outline-2 focus-visible:outline-quzetti-gold-light",
                                            isActive ? "text-quzetti-gold" : "text-white/80"
                                        )}
                                    >
                                        {layer.name}
                                    </button>
                                </li>
                            );
                        }).reverse()}
                    </ul>
                </motion.div>
            </motion.div>
        </div>
    );
}

type LayerProps = {
    layer: DishLayer;
    offset: number;
    depth: number;
    delay: number;
    phase: number;
    exploded: boolean;
    active: boolean;
    reduced: boolean;
    onHover: () => void;
    onPress: () => void;
};

function Layer({ layer, offset, depth, delay, phase, exploded, active, reduced, onHover, onPress }: LayerProps) {
    const spread = useSpread(exploded, delay, reduced);
    const transform = useTransform(spread, (v) => {
        const liftY = `${-v * offset}%`;
        if (!depth) return `translateY(${liftY})`;
        return `translate3d(0, ${liftY}, calc(var(--u) * ${v * depth}))`;
    });
    const contactShadow = useTransform(spread, [0, 0.25], [1, 0]);
    const castShadow = useTransform(spread, [0.2, 1], [0, 1]);
    const floating = exploded && !reduced;

    return (
        <motion.div
            style={{ transform, width: u(layer.width), height: u(layer.height), left: u(-layer.width / 2), bottom: u(layer.bottom), zIndex: phase }}
            className="pointer-events-none absolute will-change-transform [transform-style:preserve-3d]"
        >
            <motion.div
                className="pointer-events-none absolute inset-0"
                animate={{ transform: floating ? ['translateY(0px)', 'translateY(-3px)', 'translateY(3px)', 'translateY(0px)'] : 'translateY(0px)' }}
                transition={floating
                    ? { duration: 4.5, delay: 1.5 + phase * 0.35, repeat: Infinity, ease: 'easeInOut' }
                    : { duration: 0.2 }}
            >
                <motion.div
                    style={{ opacity: contactShadow }}
                    className="absolute inset-x-[1%] -bottom-[6%] top-[30%] rounded-[50%] bg-[radial-gradient(closest-side,rgba(30,15,5,.75)_70%,transparent)]"
                />
                <motion.div
                    style={{ opacity: castShadow }}
                    className="absolute inset-x-[4%] -bottom-[18%] top-[30%] rounded-[50%] bg-[radial-gradient(closest-side,rgba(30,15,5,.5)_45%,transparent)]"
                />
                <Image
                    {...imageProps(layer)}
                    alt=""
                    decoding="sync"
                    draggable={false}
                    className={cn("absolute inset-0 size-full max-w-none select-none transition-transform duration-300 ease-out motion-reduce:transition-none", active && "scale-105")}
                />
            </motion.div>
            {/* The round hit area keeps a layer's empty corners from covering its neighbours. */}
            <div
                className="pointer-events-auto absolute inset-0 cursor-pointer rounded-[50%]"
                onPointerMove={(e) => e.pointerType === 'mouse' && onHover()}
                onClick={onPress}
            />
        </motion.div>
    );
}

/** Gentle yaw that grows with the explode spring and can reverse mid-swing. */
function useOrbit(exploded: boolean, reduced: boolean) {
    const amount = useMotionValue(0);
    const orbitY = useMotionValue(0);

    useEffect(() => {
        if (reduced) {
            amount.jump(0);
            orbitY.jump(0);
            return;
        }
        const controls = animate(amount, exploded ? 1 : 0, {
            type: 'spring',
            stiffness: exploded ? 70 : 110,
            damping: exploded ? 16 : 20,
            restDelta: 0.0005,
            restSpeed: 0.005,
        });
        return () => controls.stop();
    }, [amount, orbitY, exploded, reduced]);

    useAnimationFrame((t) => {
        if (reduced) {
            orbitY.set(0);
            return;
        }
        orbitY.set(Math.sin(t / ORBIT_MS) * ORBIT * amount.get());
    });

    return orbitY;
}

/** Pointer offset in degrees; springs back when the pointer leaves or the dish is assembled. */
function usePointerTilt(exploded: boolean, reduced: boolean) {
    const aimX = useMotionValue(0);
    const aimY = useMotionValue(0);
    const tiltY = useSpring(aimX, { stiffness: 160, damping: 20, restDelta: 0.01 });
    const tiltX = useSpring(aimY, { stiffness: 160, damping: 20, restDelta: 0.01 });

    useEffect(() => {
        if (!exploded || reduced) {
            aimX.set(0);
            aimY.set(0);
        }
    }, [aimX, aimY, exploded, reduced]);

    const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
        if (!exploded || reduced) return;
        const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
        if (!width || !height) return;
        const nx = Math.max(-1, Math.min(1, ((e.clientX - left) / width) * 2 - 1));
        const ny = Math.max(-1, Math.min(1, ((e.clientY - top) / height) * 2 - 1));
        aimX.set(nx * TILT_Y);
        aimY.set(-ny * TILT_X);
    };

    const rest = () => {
        aimX.set(0);
        aimY.set(0);
    };

    const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
        if (e.pointerType !== 'mouse') rest();
    };

    return { tiltX, tiltY, onPointerMove, onPointerLeave: rest, onPointerUp };
}

/** 0 is assembled, 1 is separated. An interrupted spring turns around at once, keeping its speed. */
function useSpread(exploded: boolean, delay: number, reduced: boolean) {
    const spread = useMotionValue(0);

    useEffect(() => {
        const target = exploded ? 1 : 0;
        if (reduced) {
            spread.jump(target);
            return;
        }
        const resting = spread.get() === 0 || spread.get() === 1;
        const controls = animate(spread, target, {
            type: 'spring',
            stiffness: exploded ? 75 : 110,
            damping: exploded ? 13 : 19,
            restDelta: 0.0005,
            restSpeed: 0.005,
            delay: resting ? delay : 0,
        });
        // Without this a spring still waiting for its delay survives and later fights the new one.
        return () => controls.stop();
    }, [spread, exploded, delay, reduced]);

    return spread;
}

function Fallback({ image, dish, layers }: { image: string; dish: string; layers: DishLayer[] }) {
    return (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 overflow-y-auto p-4 landscape:flex-row landscape:pl-[28vw] landscape:pr-20">
            <Image src={image} alt={dish} width={1100} height={1011} sizes="(orientation: portrait) 60vw, 35vw" className="h-auto min-w-0 w-3/5 max-w-sm rounded-3xl landscape:w-1/2" />
            <ul className="space-y-2 text-sm lg:text-base">
                {[...layers].reverse().map((layer) => (
                    <li key={layer.name}>
                        <strong className="font-medium text-quzetti-gold">{layer.name}</strong>
                        <span className="text-white/75">: {layer.description}</span>
                    </li>
                ))}
            </ul>
        </div>
    );
}
