"use client"

import * as React from "react"
import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

// Card Components
interface CardProps extends React.HTMLAttributes<HTMLDivElement> {}

export function AnimatedCard({ className, ...props }: CardProps) {
  return (
    <div
      role="region"
      aria-labelledby="card-title"
      aria-describedby="card-description"
      className={cn(
        "group/animated-card relative w-full max-w-[280px] sm:max-w-[380px] overflow-hidden rounded-xl sm:rounded-2xl border border-border bg-white shadow-lg transition-all duration-500 hover:shadow-xl hover:scale-105",
        className
      )}
      {...props}
    />
  )
}

export function CardBody({ className, ...props }: CardProps) {
  return (
    <div
      role="group"
      className={cn(
        "flex flex-col space-y-1 sm:space-y-2 border-t border-border/30 p-3 sm:p-6",
        className
      )}
      {...props}
    />
  )
}

interface CardTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {}

export function CardTitle({ className, ...props }: CardTitleProps) {
  return (
    <h3
      className={cn(
        "text-base sm:text-xl leading-tight sm:leading-none font-bold tracking-tight text-foreground",
        className
      )}
      {...props}
    />
  )
}

interface CardDescriptionProps extends React.HTMLAttributes<HTMLParagraphElement> {}

export function CardDescription({ className, ...props }: CardDescriptionProps) {
  return (
    <p
      className={cn(
        "text-xs sm:text-sm leading-snug sm:leading-relaxed text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

export function CardVisual({ className, ...props }: CardProps) {
  return (
    <div
      className={cn("h-[120px] sm:h-[200px] w-full overflow-hidden", className)}
      {...props}
    />
  )
}

// Visual Component Props
interface VisualProps {
  mainColor?: string
  secondaryColor?: string
  gridColor?: string
}

interface LayerProps {
  color: string
  secondaryColor?: string
  hovered?: boolean
}

// Shared Components

const GridLayer: React.FC<{ color: string }> = ({ color }) => {
  return (
    <div
      style={{ "--grid-color": color } as React.CSSProperties}
      className="pointer-events-none absolute inset-0 z-[4] h-full w-full bg-transparent bg-[linear-gradient(to_right,var(--grid-color)_1px,transparent_1px),linear-gradient(to_bottom,var(--grid-color)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)] bg-[size:24px_24px] bg-center opacity-60"
    />
  )
}

const EllipseGradient: React.FC<{ color: string }> = ({ color }) => {
  return (
    <div
      style={{ "--ellipse-color": color } as React.CSSProperties}
      className="pointer-events-none absolute inset-0 z-[3] h-full w-full bg-transparent bg-[radial-gradient(ellipse_60%_60%_at_50%_50%,var(--ellipse-color)_0%,transparent_70%)] opacity-20"
    />
  )
}

// Visual 1: Analytics Card (Enhanced Original)
const AnalyticsVisual: React.FC<VisualProps> = ({
  mainColor = "hsl(var(--primary))",
  secondaryColor = "hsl(var(--chart-2))",
  gridColor = "hsl(var(--border))",
}) => {
  const [hovered, setHovered] = useState(false)
  const [mainProgress, setMainProgress] = useState(15)
  const [secondaryProgress, setSecondaryProgress] = useState(0)

  useEffect(() => {
    let timeout: NodeJS.Timeout

    if (hovered) {
      timeout = setTimeout(() => {
        setMainProgress(75)
        setSecondaryProgress(100)
      }, 300)
    } else {
      setMainProgress(15)
      setSecondaryProgress(0)
    }

    return () => clearTimeout(timeout)
  }, [hovered])

  const radius = 45
  const circumference = 2 * Math.PI * radius
  const mainDashoffset = circumference - (mainProgress / 100) * circumference
  const secondaryDashoffset = circumference - (secondaryProgress / 100) * circumference

  const techItems = [
    { id: 1, translateX: "120", translateY: "60", text: "Алгебра", icon: "📊" },
    { id: 2, translateX: "120", translateY: "-60", text: "Геометрия", icon: "📐" },
    { id: 3, translateX: "140", translateY: "0", text: "Анализ", icon: "📈" },
    { id: 4, translateX: "-140", translateY: "0", text: "Логика", icon: "🧠" },
    { id: 5, translateX: "-120", translateY: "60", text: "Статистика", icon: "📋" },
    { id: 6, translateX: "-120", translateY: "-60", text: "Теория", icon: "📚" },
  ]

  return (
    <>
      <div
        className="absolute inset-0 z-20"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      />
      <div className="relative h-[200px] w-[380px] overflow-hidden rounded-t-2xl">
        {/* Main Chart */}
        <div className="ease-[cubic-bezier(0.6, 0.6, 0, 1)] absolute top-0 left-0 z-[7] flex h-[240px] sm:h-[400px] w-full transform items-center justify-center transition-transform duration-700 group-hover/animated-card:-translate-y-[60px] sm:group-hover/animated-card:-translate-y-[100px] group-hover/animated-card:scale-110">
          <div className="relative flex h-[80px] sm:h-[140px] w-[80px] sm:w-[140px] items-center justify-center">
            <svg className="w-[80px] sm:w-[140px] h-[80px] sm:h-[140px]" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r={radius}
                stroke="currentColor"
                strokeWidth="8"
                fill="transparent"
                opacity={0.1}
                className="text-muted-foreground"
              />
              <circle
                cx="50"
                cy="50"
                r={radius}
                stroke={secondaryColor}
                strokeWidth="12"
                fill="transparent"
                strokeDasharray={circumference}
                strokeDashoffset={secondaryDashoffset}
                transform="rotate(-90 50 50)"
                style={{
                  transition: "stroke-dashoffset 0.7s cubic-bezier(0.6, 0.6, 0, 1)",
                }}
              />
              <circle
                cx="50"
                cy="50"
                r={radius}
                stroke={mainColor}
                strokeWidth="12"
                fill="transparent"
                strokeDasharray={circumference}
                strokeDashoffset={mainDashoffset}
                transform="rotate(-90 50 50)"
                style={{
                  transition: "stroke-dashoffset 0.7s cubic-bezier(0.6, 0.6, 0, 1)",
                }}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-lg sm:text-2xl font-bold text-foreground">
                {hovered ? (secondaryProgress > 75 ? secondaryProgress : mainProgress) : mainProgress}%
              </span>
            </div>
          </div>
        </div>

        {/* Info Badge */}
        <div className="ease-[cubic-bezier(0.6, 0.6, 0, 1)] absolute inset-0 z-[6] flex w-full translate-y-0 items-start justify-center bg-transparent p-3 sm:p-6 transition-transform duration-700 group-hover/animated-card:translate-y-full">
          <div className="ease-[cubic-bezier(0.6, 0.6, 0, 1)] rounded-lg border border-border/40 bg-white/90 px-2 sm:px-4 py-1.5 sm:py-3 opacity-100 backdrop-blur-md transition-opacity duration-500 group-hover/animated-card:opacity-0">
            <div className="flex items-center gap-3">
              <div className="h-2 sm:h-3 w-2 sm:w-3 shrink-0 rounded-full" style={{ backgroundColor: mainColor }} />
              <p className="text-xs sm:text-sm font-medium text-foreground">
                Анализ успеваемости
              </p>
            </div>
            <p className="mt-0.5 sm:mt-1 text-xs sm:text-xs text-muted-foreground hidden sm:block">
              Отслеживание прогресса в реальном времени
            </p>
          </div>
        </div>

        {/* Tech Stack Items */}
        <div className="ease-[cubic-bezier(0.6, 0.6, 0, 1)] absolute inset-0 z-[7] flex items-center justify-center opacity-0 transition-opacity duration-700 group-hover/animated-card:opacity-100">
          {techItems.map((item, index) => (
            <div
              key={item.id}
              className="ease-[cubic-bezier(0.6, 0.6, 0, 1)] absolute flex items-center justify-center gap-1 sm:gap-2 rounded-full border border-border/60 bg-white/95 px-2 sm:px-3 py-1 sm:py-1.5 backdrop-blur-md transition-all duration-700"
              style={{
                transform: hovered
                  ? `translate(${parseInt(item.translateX) * 0.6}px, ${parseInt(item.translateY) * 0.6}px)`
                  : "translate(0px, 0px)",
                transitionDelay: `${index * 100}ms`,
              }}
            >
              <span className="text-xs sm:text-sm">{item.icon}</span>
              <span className="text-xs sm:text-xs font-medium text-foreground hidden sm:inline">
                {item.text}
              </span>
            </div>
          ))}
        </div>

        <EllipseGradient color={mainColor} />
        <GridLayer color={gridColor} />
      </div>
    </>
  )
}

// Visual 2: Wave Animation Card
const WaveVisual: React.FC<VisualProps> = ({
  mainColor = "hsl(var(--chart-3))",
  secondaryColor = "hsl(var(--primary))",
  gridColor = "hsl(var(--border))",
}) => {
  const [hovered, setHovered] = useState(false)

  return (
    <>
      <div
        className="absolute inset-0 z-20"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      />
      <div className="relative h-[200px] w-[380px] overflow-hidden rounded-t-2xl">
        {/* Animated Waves */}
        <div className="absolute inset-0 z-[6]">
          <svg
            className="absolute bottom-0 left-0 w-full h-full"
            viewBox="0 0 380 200"
            fill="none"
          >
            <path
              d="M0,160 Q95,120 190,140 T380,130 L380,200 L0,200 Z"
              fill={`${mainColor}40`}
              className={cn(
                "transition-all duration-1000 ease-in-out",
                hovered ? "translate-y-0" : "translate-y-8"
              )}
            />
            <path
              d="M0,170 Q95,130 190,150 T380,140 L380,200 L0,200 Z"
              fill={`${secondaryColor}30`}
              className={cn(
                "transition-all duration-1000 ease-in-out",
                hovered ? "translate-y-0" : "translate-y-6"
              )}
              style={{ transitionDelay: "200ms" }}
            />
          </svg>
        </div>

        {/* Floating Particles */}
        <div className="absolute inset-0 z-[7]">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className={cn(
                "absolute h-2 w-2 rounded-full opacity-60 transition-all duration-1000 ease-in-out",
                hovered ? "animate-bounce" : ""
              )}
              style={{
                backgroundColor: i % 2 === 0 ? mainColor : secondaryColor,
                left: `${20 + i * 60}px`,
                top: `${80 + (i % 3) * 30}px`,
                animationDelay: `${i * 200}ms`,
                transform: hovered ? `translateY(-${(i + 1) * 20}px)` : "translateY(0)",
              }}
            />
          ))}
        </div>

        {/* Central Icon */}
        <div className="ease-[cubic-bezier(0.6, 0.6, 0, 1)] absolute inset-0 z-[8] flex items-center justify-center transition-transform duration-700 group-hover/animated-card:scale-110 group-hover/animated-card:rotate-12">
          <div className="flex h-12 sm:h-20 w-12 sm:w-20 items-center justify-center rounded-xl sm:rounded-2xl bg-chart-3/10 border border-chart-3/20">
            <svg className="h-6 sm:h-10 w-6 sm:w-10 text-chart-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
          </div>
        </div>

        <GridLayer color={gridColor} />
      </div>
    </>
  )
}

// Visual 3: Geometric Morphing Card
const GeometricVisual: React.FC<VisualProps> = ({
  mainColor = "hsl(var(--chart-1))",
  secondaryColor = "hsl(var(--chart-4))",
  gridColor = "hsl(var(--border))",
}) => {
  const [hovered, setHovered] = useState(false)

  return (
    <>
      <div
        className="absolute inset-0 z-20"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      />
      <div className="relative h-[200px] w-[380px] overflow-hidden rounded-t-2xl">
        {/* Morphing Shapes */}
        <div className="absolute inset-0 z-[6] flex items-center justify-center">
          <div className="relative">
            {/* Main Shape */}
            <div
              className={cn(
                "transition-all duration-1000 ease-in-out",
                hovered ? "rotate-180 scale-150" : "rotate-0 scale-100"
              )}
              style={{ backgroundColor: mainColor }}
            >
              <div className="h-20 w-20 rounded-lg opacity-80" />
            </div>
            
            {/* Orbiting Shapes */}
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className={cn(
                  "absolute h-4 w-4 rounded-full transition-all duration-1000 ease-in-out",
                  hovered ? "opacity-100" : "opacity-60"
                )}
                style={{
                  backgroundColor: i % 2 === 0 ? secondaryColor : mainColor,
                  top: "50%",
                  left: "50%",
                  transform: hovered
                    ? `translate(-50%, -50%) rotate(${i * 90 + 180}deg) translateX(60px) rotate(-${i * 90 + 180}deg)`
                    : `translate(-50%, -50%) rotate(${i * 90}deg) translateX(40px) rotate(-${i * 90}deg)`,
                  transitionDelay: `${i * 100}ms`,
                }}
              />
            ))}
          </div>
        </div>

        {/* Background Pattern */}
        <div className="absolute inset-0 z-[5]">
          <svg width="380" height="200" className="opacity-10">
            <defs>
              <pattern id="hexagon" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                <polygon points="20,2 32,12 32,28 20,38 8,28 8,12" fill="none" stroke={mainColor} strokeWidth="1"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#hexagon)" />
          </svg>
        </div>

        {/* Central Geometric Icon */}
        <div className="ease-[cubic-bezier(0.6, 0.6, 0, 1)] absolute inset-0 z-[8] flex items-center justify-center transition-transform duration-700 group-hover/animated-card:scale-110">
          <div className="flex h-12 sm:h-20 w-12 sm:w-20 items-center justify-center rounded-xl sm:rounded-2xl bg-chart-1/10 border border-chart-1/20">
            <svg className="h-6 sm:h-10 w-6 sm:w-10 text-chart-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
        </div>

        <GridLayer color={gridColor} />
      </div>
    </>
  )
}

// Visual 4: Network Graph Card
const NetworkVisual: React.FC<VisualProps> = ({
  mainColor = "hsl(var(--chart-5))",
  secondaryColor = "hsl(var(--chart-2))",
  gridColor = "hsl(var(--border))",
}) => {
  const [hovered, setHovered] = useState(false)

  const nodes = [
    { id: 1, x: 190, y: 100, size: 8 },
    { id: 2, x: 120, y: 60, size: 6 },
    { id: 3, x: 260, y: 80, size: 6 },
    { id: 4, x: 100, y: 140, size: 5 },
    { id: 5, x: 280, y: 140, size: 5 },
    { id: 6, x: 190, y: 40, size: 4 },
    { id: 7, x: 190, y: 160, size: 4 },
  ]

  return (
    <>
      <div
        className="absolute inset-0 z-20"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      />
      <div className="relative h-[200px] w-[380px] overflow-hidden rounded-t-2xl">
        {/* Network Lines */}
        <svg className="absolute inset-0 z-[6] h-full w-full">
          {nodes.map((node, i) =>
            nodes.slice(i + 1).map((targetNode, j) => (
              <line
                key={`${i}-${j}`}
                x1={node.x}
                y1={node.y}
                x2={targetNode.x}
                y2={targetNode.y}
                stroke={hovered ? mainColor : secondaryColor}
                strokeWidth={hovered ? 2 : 1}
                opacity={hovered ? 0.8 : 0.4}
                className="transition-all duration-500 ease-in-out"
                style={{ transitionDelay: `${(i + j) * 50}ms` }}
              />
            ))
          )}
        </svg>

        {/* Network Nodes */}
        <div className="absolute inset-0 z-[7]">
          {nodes.map((node, i) => (
            <div
              key={node.id}
              className={cn(
                "absolute rounded-full transition-all duration-500 ease-in-out",
                hovered ? "animate-pulse" : ""
              )}
              style={{
                left: node.x - node.size / 2,
                top: node.y - node.size / 2,
                width: hovered ? node.size * 1.5 : node.size,
                height: hovered ? node.size * 1.5 : node.size,
                backgroundColor: i === 0 ? mainColor : secondaryColor,
                transitionDelay: `${i * 100}ms`,
              }}
            />
          ))}
        </div>

        {/* Central Icon */}
        <div className="ease-[cubic-bezier(0.6, 0.6, 0, 1)] absolute inset-0 z-[8] flex items-center justify-center transition-transform duration-700 group-hover/animated-card:scale-110">
          <div className="flex h-12 sm:h-20 w-12 sm:w-20 items-center justify-center rounded-xl sm:rounded-2xl bg-chart-5/10 border border-chart-5/20">
            <svg className="h-6 sm:h-10 w-6 sm:w-10 text-chart-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
            </svg>
          </div>
        </div>

        <EllipseGradient color={mainColor} />
        <GridLayer color={gridColor} />
      </div>
    </>
  )
}

// Main Component
export default function InteractiveCards() {
  const cards = [
    {
      visual: <AnalyticsVisual mainColor="hsl(var(--primary))" secondaryColor="hsl(var(--chart-2))" />,
      title: "Движение вперёд",
      description: "Каждый этап помогает участникам раскрывать потенциал и готовиться к новым вызовам."
    },
    {
      visual: <WaveVisual mainColor="hsl(var(--chart-3))" secondaryColor="hsl(var(--primary))" />,
      title: "Инновационные задания",
      description: "Нестандартные форматы и задания международного уровня развивают креативность и логику."
    },
    {
      visual: <GeometricVisual mainColor="hsl(var(--chart-1))" secondaryColor="hsl(var(--chart-4))" />,
      title: "Честная оценка результатов",
      description: "Объективная система проверки гарантирует справедливый выбор финалистов."
    },
    {
      visual: <NetworkVisual mainColor="hsl(var(--chart-5))" secondaryColor="hsl(var(--chart-2))" />,
      title: "Международное признание",
      description: "Финалисты становятся частью глобального сообщества и получают новые возможности."
    }
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-8 place-items-center">
      {cards.map((card, index) => (
        <AnimatedCard key={index}>
          <CardVisual>
            {card.visual}
          </CardVisual>
          <CardBody>
            <CardTitle className="font-display">{card.title}</CardTitle>
            <CardDescription className="font-sans">{card.description}</CardDescription>
          </CardBody>
        </AnimatedCard>
      ))}
    </div>
  )
}