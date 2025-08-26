"use client"

import React, { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { DivideIcon as LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

interface NavItem {
  name: string
  url: string
  icon: LucideIcon
}

interface NavBarProps {
  items: NavItem[]
  className?: string
}

export function NavBar({ items, className }: NavBarProps) {
  const [activeTab, setActiveTab] = useState(items[0].name)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    handleScroll()
    window.addEventListener("scroll", handleScroll)
    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])

  useEffect(() => {
    let ticking = false
    
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          updateActiveTab()
          ticking = false
        })
        ticking = true
      }
    }
    
    const updateActiveTab = () => {
      const sections = ['#about', '#event', '#prizes', '#faq']
      const scrollPosition = window.scrollY + 150
      
      for (const section of sections) {
        const element = document.querySelector(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          const elementTop = rect.top + window.scrollY
          const elementBottom = elementTop + rect.height - 100
          
          if (scrollPosition >= elementTop && scrollPosition < elementBottom) {
            const item = items.find(item => item.url === section)
            if (item) {
              setActiveTab(item.name)
            }
            return
          }
        }
      }
      
      // If at top of page, set to home
      if (window.scrollY < 200) {
        setActiveTab(items[0].name)
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [items])

  const handleClick = (itemName: string, url: string) => {
    setActiveTab(itemName)
    
    if (url.startsWith('#')) {
      if (url === '#') {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      } else {
        const element = document.querySelector(url)
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' })
        }
      }
    }
  }


  return (
    <div
      className={cn(
        "fixed top-0 left-1/2 -translate-x-1/2 z-50 pt-3 sm:pt-6 px-4 sm:px-0",
        className,
      )}
    >
      <div className="flex items-center gap-1 sm:gap-3 bg-background/20 border border-white/10 backdrop-blur-xl py-1 px-1 rounded-full shadow-lg max-w-[calc(100vw-2rem)] sm:max-w-none">
        {/* Dynamic Infinity Logo */}
        <div className="flex items-center px-2 sm:px-3">
          <div className="w-6 h-6 sm:w-8 sm:h-8 bg-primary rounded-lg sm:rounded-xl flex items-center justify-center mr-1 sm:mr-2">
            <span className="text-xs sm:text-base text-primary-foreground">∞</span>
          </div>
          <span className="text-xs sm:text-sm font-semibold text-foreground hidden xs:inline">
            Infinity
          </span>
        </div>
        
        {/* Separator */}
        <div className="w-px h-4 sm:h-6 bg-border/50 hidden xs:block" />
        
        {items.map((item) => {
          const Icon = item.icon
          const isActive = activeTab === item.name

          return (
            <motion.button
              key={item.name}
              onClick={() => handleClick(item.name, item.url)}
              animate={{
                backgroundColor: isActive 
                  ? "rgba(255, 255, 255, 0.8)" 
                  : "rgba(255, 255, 255, 0)",
                color: isActive 
                  ? "hsl(var(--foreground))" 
                  : "hsla(var(--foreground), 0.6)",
                boxShadow: isActive 
                  ? "0 1px 2px 0 rgb(0 0 0 / 0.05)" 
                  : "0 0 0 0 rgb(0 0 0 / 0)"
              }}
              whileHover={{
                backgroundColor: isActive 
                  ? "rgba(255, 255, 255, 0.8)" 
                  : "rgba(255, 255, 255, 0.2)",
                color: isActive 
                  ? "hsl(var(--foreground))" 
                  : "hsla(var(--foreground), 0.8)"
              }}
              transition={{
                duration: 0.3,
                ease: "easeInOut"
              }}
              className={cn(
                "relative cursor-pointer text-xs sm:text-sm font-semibold px-3 sm:px-6 py-1.5 sm:py-2 rounded-full min-w-0"
              )}
            >
              <span className="hidden sm:inline">{item.name}</span>
              <span className="sm:hidden">
                <Icon size={16} strokeWidth={2.5} />
              </span>
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}
