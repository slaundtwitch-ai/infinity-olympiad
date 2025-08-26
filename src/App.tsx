import { ShimmerButton } from './components/ui/shimmer-button';
import { NavBar } from './components/ui/tubelight-navbar';
import { 
  ArrowRight, 
  Play, 
  Trophy, 
  Users, 
  Heart, 
  BookOpen, 
  Laptop, 
  Headphones,
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Menu,
  X,
  Star,
  Award,
  Globe,
  ChevronDown,
  Calculator,
  Target,
  Zap,
  Shield,
  Lock,
  Calendar,
  Clock,
  CheckCircle,
  Gift,
  Users2,
  GraduationCap,
  Infinity,
  ChevronRight,
  Plus,
  Minus,
  Home,
  Info,
  Trophy as TrophyIcon,
  HelpCircle,
  Send
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { AnimatedGridPattern } from './components/ui/animated-grid-pattern';
import InteractiveCards from './components/ui/interactive-bento-grid';

// Utility function for class names
function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ');
}

// Button Component
interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  onClick?: () => void;
}

function Button({ children, variant = 'primary', size = 'md', className, onClick }: ButtonProps) {
  const baseClasses = 'inline-flex items-center justify-center font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none';
  
  const variants = {
    primary: 'bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm',
    secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/80 shadow-sm',
    outline: 'border border-input bg-background hover:bg-accent hover:text-accent-foreground',
    ghost: 'hover:bg-accent hover:text-accent-foreground'
  };
  
  const sizes = {
    sm: 'h-9 px-3 text-sm rounded-full',
    md: 'h-10 px-4 py-2 text-sm rounded-full',
    lg: 'h-11 px-8 text-base rounded-full'
  };
  
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={cn(baseClasses, variants[variant], sizes[size], className)}
      onClick={onClick}
    >
      {children}
    </motion.button>
  );
}

// Interactive Hover Button Component
function InteractiveHoverButton({ text }: { text: string }) {
  return (
    <Button variant="primary" size="md">
      {text}
    </Button>
  );
}

// New Tubelight Navbar Component
function TubelightNavbar() {
  const navItems = [
    { name: 'Главная', url: '#', icon: Home },
    { name: 'О нас', url: '#about', icon: Info },
    { name: 'IMC 2025', url: '#event', icon: TrophyIcon },
    { name: 'Призы', url: '#prizes', icon: Gift },
    { name: 'FAQ', url: '#faq', icon: HelpCircle }
  ];

  return <NavBar items={navItems} />;
}

// Hero Section
function Hero() {
  // Educational background icons for hero
  const heroBackgroundIcons = [
    { icon: '∑', x: '8%', y: '20%', size: '3rem', opacity: 0.03, delay: 0 },
    { icon: '∫', x: '92%', y: '25%', size: '2.5rem', opacity: 0.04, delay: 0.8 },
    { icon: 'π', x: '12%', y: '70%', size: '2rem', opacity: 0.03, delay: 1.6 },
    { icon: '√', x: '88%', y: '75%', size: '2.2rem', opacity: 0.04, delay: 2.4 },
    { icon: '∞', x: '5%', y: '45%', size: '1.8rem', opacity: 0.03, delay: 3.2 },
    { icon: 'α', x: '95%', y: '50%', size: '1.6rem', opacity: 0.04, delay: 4 },
    { icon: '∆', x: '15%', y: '35%', size: '2.4rem', opacity: 0.03, delay: 4.8 },
    { icon: 'θ', x: '85%', y: '60%', size: '1.8rem', opacity: 0.04, delay: 5.6 },
    { icon: '≈', x: '10%', y: '55%', size: '1.5rem', opacity: 0.03, delay: 6.4 },
    { icon: '≤', x: '90%', y: '40%', size: '1.7rem', opacity: 0.04, delay: 7.2 },
    { icon: '∂', x: '20%', y: '80%', size: '2rem', opacity: 0.03, delay: 8 },
    { icon: 'Ω', x: '80%', y: '20%', size: '2.2rem', opacity: 0.04, delay: 8.8 },
    { icon: '∇', x: '25%', y: '25%', size: '1.6rem', opacity: 0.03, delay: 9.6 },
    { icon: 'λ', x: '75%', y: '85%', size: '1.8rem', opacity: 0.04, delay: 10.4 },
    { icon: '∃', x: '6%', y: '65%', size: '1.4rem', opacity: 0.03, delay: 11.2 },
    { icon: '∀', x: '94%', y: '65%', size: '1.5rem', opacity: 0.04, delay: 12 },
  ];

  return (
    <section className="relative min-h-screen flex items-center bg-gradient-to-br from-background via-muted/20 to-background overflow-hidden">
      {/* Animated Grid Pattern Background */}
      <AnimatedGridPattern
        numSquares={30}
        maxOpacity={0.1}
        duration={3}
        repeatDelay={1}
        className={cn(
          "[mask-image:radial-gradient(800px_circle_at_center,white,transparent)]",
          "inset-x-0 inset-y-[-30%] h-[200%] skew-y-12 fill-primary/20 stroke-primary/10",
        )}
      />

      {/* Educational Background Icons */}
      <div className="absolute inset-0 pointer-events-none">
        {heroBackgroundIcons.map((item, index) => (
          <motion.div
            key={index}
            className="absolute text-primary font-bold select-none"
            style={{
              left: item.x,
              top: item.y,
              fontSize: item.size,
              opacity: item.opacity,
            }}
            initial={{ opacity: 0, scale: 0.3, rotate: -360 }}
            animate={{ 
              opacity: item.opacity, 
              scale: 1, 
              rotate: 0,
            }}
            transition={{ 
              duration: 3,
              delay: item.delay,
              ease: "easeOut"
            }}
          >
            {item.icon}
          </motion.div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 pt-16">
        <div className="text-center space-y-8">
          <motion.div 
            className="space-y-6"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold text-foreground leading-tight tracking-tight">
              <span className="font-display font-black">Infinity Olympiads</span>
            </h1>
            
            <p className="font-sans text-2xl md:text-3xl text-muted-foreground max-w-4xl mx-auto leading-relaxed font-medium">
              Международные олимпиады для школьников. Начни с математики в 2025 году.
            </p>
          </motion.div>
          
          <motion.div 
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: 0.6 }}
  className="flex flex-col sm:flex-row gap-4 justify-center sm:justify-start pt-8 w-full"
>
  <a 
    href="https://wa.link/ueaydj" 
    target="_blank" 
    rel="noopener noreferrer"
    className="flex justify-center sm:justify-start w-full sm:w-auto"
  >
    <ShimmerButton 
      className="text-lg px-8 py-4"
      background="rgba(0, 0, 0, 1)"
    >
      <span className="text-white font-semibold relative z-10">Зарегистрироваться</span>
    </ShimmerButton>
  </a>

  <a 
    href="https://wa.link/7nna6a" 
    target="_blank" 
    rel="noopener noreferrer"
    className="flex justify-center sm:justify-start w-full sm:w-auto"
  >
    <Button 
      variant="outline" 
      size="lg" 
      className="group text-lg px-12 py-4 h-auto"
    >
      <Play className="mr-2 h-5 w-5" />
      Подробнее
    </Button>
  </a>
</motion.div>

        </div>
      </div>
    </section>
  );
}

// Trust Bar
function TrustBar() {
  // Educational background icons for trust bar
  const trustBackgroundIcons = [
    { icon: '∑', x: '8%', y: '25%', size: '1.5rem', opacity: 0.04, delay: 0 },
    { icon: '∫', x: '92%', y: '30%', size: '1.3rem', opacity: 0.05, delay: 0.4 },
    { icon: 'π', x: '15%', y: '70%', size: '1.2rem', opacity: 0.04, delay: 0.8 },
    { icon: '√', x: '85%', y: '75%', size: '1.4rem', opacity: 0.05, delay: 1.2 },
    { icon: '∞', x: '5%', y: '50%', size: '1.1rem', opacity: 0.04, delay: 1.6 },
    { icon: 'α', x: '95%', y: '55%', size: '1rem', opacity: 0.05, delay: 2 },
  ];

  const partners = [
    
  ];

  return (
    <section className="py-16 bg-muted/30 border-y border-border">
      {/* Educational Background Icons */}
      <div className="absolute inset-0 pointer-events-none">
        {trustBackgroundIcons.map((item, index) => (
          <motion.div
            key={index}
            className="absolute text-primary font-bold select-none"
            style={{
              left: item.x,
              top: item.y,
              fontSize: item.size,
              opacity: item.opacity,
            }}
            initial={{ opacity: 0, scale: 0.4, rotate: -120 }}
            animate={{ 
              opacity: item.opacity, 
              scale: 1, 
              rotate: 0,
            }}
            transition={{ 
              duration: 2.5,
              delay: item.delay,
              ease: "easeOut"
            }}
          >
            {item.icon}
          </motion.div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center space-y-8">
          <div className="flex items-center justify-center space-x-4 text-sm text-muted-foreground">
            <div className="flex items-center space-x-2">
              <Lock className="h-4 w-4" />
              <span>Безопасная регистрация</span>
            </div>
            <div className="flex items-center space-x-2">
              <Shield className="h-4 w-4" />
              <span>Сертифицированная платформа</span>
            </div>
          </div>
          
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground uppercase tracking-wide">Партнёры и участники</p>
            <div className="flex flex-wrap items-center justify-center gap-8 opacity-60">
              {partners.map((partner, index) => (
                <div key={index} className="text-foreground font-medium text-base">
                  {partner}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Interactive Features Section
function InteractiveFeatures() {
  // Educational background icons for interactive features
  const featuresBackgroundIcons = [
    { icon: '∑', x: '6%', y: '18%', size: '1.8rem', opacity: 0.04, delay: 0 },
    { icon: '∫', x: '94%', y: '22%', size: '1.6rem', opacity: 0.05, delay: 0.5 },
    { icon: 'π', x: '10%', y: '78%', size: '1.4rem', opacity: 0.04, delay: 1 },
    { icon: '√', x: '90%', y: '82%', size: '1.5rem', opacity: 0.05, delay: 1.5 },
    { icon: '∞', x: '4%', y: '48%', size: '1.3rem', opacity: 0.04, delay: 2 },
    { icon: 'α', x: '96%', y: '52%', size: '1.2rem', opacity: 0.05, delay: 2.5 },
    { icon: '∆', x: '14%', y: '38%', size: '1.6rem', opacity: 0.04, delay: 3 },
    { icon: 'θ', x: '86%', y: '68%', size: '1.3rem', opacity: 0.05, delay: 3.5 },
    { icon: '≈', x: '8%', y: '62%', size: '1.1rem', opacity: 0.04, delay: 4 },
    { icon: '≤', x: '92%', y: '38%', size: '1.2rem', opacity: 0.05, delay: 4.5 },
  ];

  return (
    <section id="about" className="py-24 bg-muted/30 relative overflow-hidden">
      {/* Educational Background Icons */}
      <div className="absolute inset-0 pointer-events-none">
        {featuresBackgroundIcons.map((item, index) => (
          <motion.div
            key={index}
            className="absolute text-primary font-bold select-none"
            style={{
              left: item.x,
              top: item.y,
              fontSize: item.size,
              opacity: item.opacity,
            }}
            initial={{ opacity: 0, scale: 0.3, rotate: -180 }}
            whileInView={{ 
              opacity: item.opacity, 
              scale: 1, 
              rotate: 0,
            }}
            viewport={{ once: true }}
            transition={{ 
              duration: 2.2,
              delay: item.delay,
              ease: "easeOut"
            }}
          >
            {item.icon}
          </motion.div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-4 mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">
            Интерактивные возможности
          </h2>
          <p className="font-sans text-xl text-muted-foreground max-w-3xl mx-auto font-medium">
            Современные инструменты для эффективного обучения и участия в олимпиадах
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex justify-center"
        >
          <InteractiveCards />
        </motion.div>
      </div>
    </section>
  );
}

// Featured Event Section
function FeaturedEvent() {
  // Educational background icons for featured event
  const eventBackgroundIcons = [
    { icon: '∑', x: '7%', y: '20%', size: '1.7rem', opacity: 0.04, delay: 0 },
    { icon: '∫', x: '93%', y: '25%', size: '1.5rem', opacity: 0.05, delay: 0.6 },
    { icon: 'π', x: '12%', y: '75%', size: '1.3rem', opacity: 0.04, delay: 1.2 },
    { icon: '√', x: '88%', y: '80%', size: '1.4rem', opacity: 0.05, delay: 1.8 },
    { icon: '∞', x: '5%', y: '45%', size: '1.2rem', opacity: 0.04, delay: 2.4 },
    { icon: 'α', x: '95%', y: '50%', size: '1.1rem', opacity: 0.05, delay: 3 },
    { icon: '∆', x: '15%', y: '35%', size: '1.5rem', opacity: 0.04, delay: 3.6 },
    { icon: 'θ', x: '85%', y: '65%', size: '1.2rem', opacity: 0.05, delay: 4.2 },
  ];

  return (
    <section id="event" className="py-24 bg-muted/30 relative overflow-hidden">
      {/* Educational Background Icons */}
      <div className="absolute inset-0 pointer-events-none">
        {eventBackgroundIcons.map((item, index) => (
          <motion.div
            key={index}
            className="absolute text-primary font-bold select-none"
            style={{
              left: item.x,
              top: item.y,
              fontSize: item.size,
              opacity: item.opacity,
            }}
            initial={{ opacity: 0, scale: 0.4, rotate: -150 }}
            whileInView={{ 
              opacity: item.opacity, 
              scale: 1, 
              rotate: 0,
            }}
            viewport={{ once: true }}
            transition={{ 
              duration: 2.3,
              delay: item.delay,
              ease: "easeOut"
            }}
          >
            {item.icon}
          </motion.div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-8"
        >
          <div className="space-y-4">
            <div className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-primary/10 text-primary">
              Избранное событие
            </div>
            <h2 className="text-5xl md:text-6xl font-bold text-foreground">
              IMC 2025
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Международная интернет-олимпиада по математике
            </p>
          </div>

          <div className="bg-card p-8 rounded-2xl shadow-sm border border-border max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="space-y-6">
                <div className="flex items-center space-x-3">
                  <Calendar className="h-5 w-5 text-primary" />
                  <span className="text-lg font-medium">15–20 декабря 2025</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Clock className="h-5 w-5 text-primary" />
                  <span className="text-muted-foreground">Отборочный тур онлайн</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Trophy className="h-5 w-5 text-primary" />
                  <span className="text-muted-foreground">Финал для лучших участников</span>
                </div>
              </div>
              <div className="text-center">
                <a 
                  href="https://wa.link/7nna6a" 
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  <Button size="lg" variant="primary" className="group">
                    Подробнее о IMC 2025
                    <ChevronRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// Benefits Section (Bento Grid)
function Benefits() {
  // Educational background icons for benefits
  const benefitsBackgroundIcons = [
    { icon: '∑', x: '5%', y: '15%', size: '1.8rem', opacity: 0.04, delay: 0 },
    { icon: '∫', x: '95%', y: '20%', size: '1.6rem', opacity: 0.05, delay: 0.6 },
    { icon: 'π', x: '8%', y: '75%', size: '1.4rem', opacity: 0.04, delay: 1.2 },
    { icon: '√', x: '92%', y: '80%', size: '1.5rem', opacity: 0.05, delay: 1.8 },
    { icon: '∞', x: '3%', y: '45%', size: '1.3rem', opacity: 0.04, delay: 2.4 },
    { icon: 'α', x: '97%', y: '50%', size: '1.2rem', opacity: 0.05, delay: 3 },
    { icon: '∆', x: '12%', y: '35%', size: '1.6rem', opacity: 0.04, delay: 3.6 },
    { icon: 'θ', x: '88%', y: '65%', size: '1.3rem', opacity: 0.05, delay: 4.2 },
    { icon: '≈', x: '6%', y: '60%', size: '1.1rem', opacity: 0.04, delay: 4.8 },
    { icon: '≤', x: '94%', y: '35%', size: '1.2rem', opacity: 0.05, delay: 5.4 },
  ];

  const benefits = [
    {
      title: 'Сертификат на английском',
      description: 'Международный сертификат для портфолио',
      icon: Award,
      className: 'md:col-span-2'
    },
    {
      title: 'Престиж портфолио',
      description: 'Преимущество при поступлении',
      icon: Star,
      className: ''
    },
    {
      title: 'Отборочный тур онлайн',
      description: 'Участвуйте из любой точки мира',
      icon: Globe,
      className: ''
    },
    {
      title: 'Ценные призы',
      description: 'Денежные призы',
      icon: Gift,
      className: 'md:col-span-2'
    }
  ];

  return (
    <section className="py-24 bg-background relative overflow-hidden">
      {/* Educational Background Icons */}
      <div className="absolute inset-0 pointer-events-none">
        {benefitsBackgroundIcons.map((item, index) => (
          <motion.div
            key={index}
            className="absolute text-primary font-bold select-none"
            style={{
              left: item.x,
              top: item.y,
              fontSize: item.size,
              opacity: item.opacity,
            }}
            initial={{ opacity: 0, scale: 0.4, rotate: -90 }}
            whileInView={{ 
              opacity: item.opacity, 
              scale: 1, 
              rotate: 0,
            }}
            viewport={{ once: true }}
            transition={{ 
              duration: 2,
              delay: item.delay,
              ease: "easeOut"
            }}
          >
            {item.icon}
          </motion.div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-4 mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Преимущества участия
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Что вы получите, участвуя в наших олимпиадах
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className={cn(
                "bg-card p-8 rounded-2xl shadow-sm border border-border hover:shadow-md transition-shadow",
                benefit.className
              )}
            >
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center flex-shrink-0">
                  <benefit.icon className="h-6 w-6" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold text-foreground">{benefit.title}</h3>
                  <p className="text-muted-foreground">
                    {benefit.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Prizes Section
function Prizes() {
  // Educational background icons for prizes
  const prizesBackgroundIcons = [
    { icon: '∑', x: '9%', y: '15%', size: '1.6rem', opacity: 0.04, delay: 0 },
    { icon: '∫', x: '91%', y: '20%', size: '1.4rem', opacity: 0.05, delay: 0.5 },
    { icon: 'π', x: '13%', y: '80%', size: '1.2rem', opacity: 0.04, delay: 1 },
    { icon: '√', x: '87%', y: '85%', size: '1.3rem', opacity: 0.05, delay: 1.5 },
    { icon: '∞', x: '6%', y: '50%', size: '1.1rem', opacity: 0.04, delay: 2 },
    { icon: 'α', x: '94%', y: '55%', size: '1rem', opacity: 0.05, delay: 2.5 },
    { icon: '∆', x: '16%', y: '35%', size: '1.4rem', opacity: 0.04, delay: 3 },
    { icon: 'θ', x: '84%', y: '65%', size: '1.1rem', opacity: 0.05, delay: 3.5 },
    { icon: '≈', x: '11%', y: '65%', size: '1rem', opacity: 0.04, delay: 4 },
    { icon: '≤', x: '89%', y: '35%', size: '1.1rem', opacity: 0.05, delay: 4.5 },
  ];

  const prizes = [
    {
      place: '1 место',
      icon: Trophy,
      prize: '150,000 тенге',
      description: '',
      color: 'bg-yellow-50 text-yellow-600',
      highlight: true
    },
    {
      place: '2 место',
      icon: Trophy,
      prize: '100,000 тенге',
      description: '',
      color: 'bg-gray-50 text-gray-600',
      highlight: false
    },
    {
      place: '3 место',
      icon: Trophy,
      prize: '50,000 тенге',
      description: '',
      color: 'bg-blue-50 text-blue-600',
      highlight: false
    }
  ];

  return (
    <section id="prizes" className="py-24 bg-muted/30 relative overflow-hidden">
      {/* Educational Background Icons */}
      <div className="absolute inset-0 pointer-events-none">
        {prizesBackgroundIcons.map((item, index) => (
          <motion.div
            key={index}
            className="absolute text-primary font-bold select-none"
            style={{
              left: item.x,
              top: item.y,
              fontSize: item.size,
              opacity: item.opacity,
            }}
            initial={{ opacity: 0, scale: 0.3, rotate: -200 }}
            whileInView={{ 
              opacity: item.opacity, 
              scale: 1, 
              rotate: 0,
            }}
            viewport={{ once: true }}
            transition={{ 
              duration: 2.4,
              delay: item.delay,
              ease: "easeOut"
            }}
          >
            {item.icon}
          </motion.div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-4 mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Призы и награды
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Ценные призы ждут лучших участников олимпиады
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {prizes.map((prize, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              className={cn(
                "bg-card p-8 rounded-2xl shadow-sm border border-border text-center hover:shadow-md transition-shadow",
                prize.highlight && "ring-2 ring-primary/20 scale-105"
              )}
            >
              <div className={`w-16 h-16 ${prize.color} rounded-2xl flex items-center justify-center mx-auto mb-6`}>
                <prize.icon className="h-8 w-8" />
              </div>
              <div className="space-y-3">
                <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-muted text-muted-foreground">
                  {prize.place}
                </div>
                <h3 className="text-xl font-semibold text-foreground">{prize.prize}</h3>
                <p className="text-muted-foreground">
                  {prize.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Timeline Section
function Timeline() {
  const steps = [
    {
      title: 'Регистрация',
      description: 'Подача заявки до 15 ноября 2025',
      icon: Users,
      date: 'До 15 ноября'
    },
    {
      title: 'Отборочный тур',
      description: 'Онлайн-тестирование 15-20 декабря',
      icon: Calculator,
      date: '15-20 декабря'
    },
    {
      title: 'Финал',
      description: 'Финальный тур для лучших участников',
      icon: Trophy,
      date: 'Точные даты и места будут объявлены после результатов отборочного тура'
    },
    {
      title: 'Награждение',
      description: 'Объявление результатов и вручение призов',
      icon: Award,
      date: '7 дней после финала'
    }
  ];

  // Educational background icons
  const backgroundIcons = [
    { icon: '∑', x: '10%', y: '15%', size: '2rem', opacity: 0.05, delay: 0 },
    { icon: '∫', x: '85%', y: '20%', size: '1.8rem', opacity: 0.06, delay: 0.5 },
    { icon: 'π', x: '15%', y: '75%', size: '1.5rem', opacity: 0.04, delay: 1 },
    { icon: '√', x: '90%', y: '80%', size: '1.6rem', opacity: 0.05, delay: 1.5 },
    { icon: '∞', x: '5%', y: '45%', size: '1.4rem', opacity: 0.06, delay: 2 },
    { icon: 'α', x: '95%', y: '50%', size: '1.3rem', opacity: 0.04, delay: 2.5 },
    { icon: '∆', x: '20%', y: '35%', size: '1.7rem', opacity: 0.05, delay: 3 },
    { icon: 'θ', x: '80%', y: '65%', size: '1.4rem', opacity: 0.06, delay: 3.5 },
    { icon: '≈', x: '12%', y: '60%', size: '1.2rem', opacity: 0.04, delay: 4 },
    { icon: '≤', x: '88%', y: '35%', size: '1.3rem', opacity: 0.05, delay: 4.5 },
    { icon: '∂', x: '25%', y: '85%', size: '1.5rem', opacity: 0.06, delay: 5 },
    { icon: 'Ω', x: '75%', y: '15%', size: '1.6rem', opacity: 0.04, delay: 5.5 },
  ];

  return (
    <section className="py-24 bg-background relative overflow-hidden">
      {/* Educational Background Icons */}
      <div className="absolute inset-0 pointer-events-none">
        {backgroundIcons.map((item, index) => (
          <motion.div
            key={index}
            className="absolute text-primary font-bold select-none"
            style={{
              left: item.x,
              top: item.y,
              fontSize: item.size,
              opacity: item.opacity,
            }}
            initial={{ opacity: 0, scale: 0.5, rotate: -180 }}
            animate={{ 
              opacity: item.opacity, 
              scale: 1, 
              rotate: 0,
            }}
            transition={{ 
              duration: 2,
              delay: item.delay,
              ease: "easeOut"
            }}
          >
            {item.icon}
          </motion.div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-4 mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Этапы
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Этапы участия в олимпиаде IMC 2025
          </p>
        </motion.div>

        <div className="grid md:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              className="relative"
            >
              {/* Card container */}
              <div className="bg-card p-3 sm:p-6 rounded-lg sm:rounded-2xl shadow-sm border border-border">
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold text-foreground">
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </div>

              {/* Optional extra content */}
              <div className="max-w-4xl mx-auto px-2 sm:px-0"></div>

              {/* Vertical line between steps */}
              {index < steps.length - 1 && (
                <div className="absolute left-4 sm:left-8 top-0 bottom-0 w-0.5 bg-primary/20"></div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// New Testimonials Component
function NewTestimonials() {
  // Educational background icons for testimonials
  const testimonialsBackgroundIcons = [
    { icon: "∑", x: "5%", y: "12%", size: "1.5rem", opacity: 0.04, delay: 0 },
    { icon: "∫", x: "95%", y: "18%", size: "1.3rem", opacity: 0.05, delay: 0.4 },
    { icon: "π", x: "8%", y: "88%", size: "1.1rem", opacity: 0.04, delay: 0.8 },
    { icon: "√", x: "92%", y: "92%", size: "1.2rem", opacity: 0.05, delay: 1.2 },
    { icon: "∞", x: "3%", y: "45%", size: "1rem", opacity: 0.04, delay: 1.6 },
    { icon: "α", x: "97%", y: "50%", size: "0.9rem", opacity: 0.05, delay: 2 },
    { icon: "∆", x: "12%", y: "25%", size: "1.3rem", opacity: 0.04, delay: 2.4 },
    { icon: "θ", x: "88%", y: "75%", size: "1rem", opacity: 0.05, delay: 2.8 },
    { icon: "≈", x: "6%", y: "65%", size: "0.9rem", opacity: 0.04, delay: 3.2 },
    { icon: "≤", x: "94%", y: "35%", size: "1rem", opacity: 0.05, delay: 3.6 },
    { icon: "∂", x: "15%", y: "80%", size: "1.1rem", opacity: 0.04, delay: 4 },
    { icon: "Ω", x: "85%", y: "20%", size: "1.2rem", opacity: 0.05, delay: 4.4 },
  ];

  const russianTestimonials = [
    {
      text: "Дочь участвовала впервые. Задачи были интересные и помогли ей глубже понять математику.",
      name: "Айжан Тлеубаева",
      role: "Мама ученицы 9 класса",
      image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150&h=150&fit=crop&crop=face",
    },
    {
      text: "Олимпиада прошла организованно и в современном формате. Удобно, что всё можно было пройти онлайн.",
      name: "Нурлан Алимов",
      role: "Участник 10 класс",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    },
    {
      text: "Сертификат участия стал хорошим дополнением в портфолио сына. Важно, что это международный проект.",
      name: "Гульмира Касенова",
      role: "Мама участника",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
    },
    {
      text: "Как учитель математики, могу отметить высокий уровень заданий. Рекомендую олимпиаду своим ученикам.",
      name: "Асхат Жумабаев",
      role: "Учитель математики",
      image: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=150&h=150&fit=crop&crop=face",
    },
    {
      text: "Сын участвовал впервые. Ему понравился современный интерфейс и сама атмосфера соревнования.",
      name: "Алия Сагинова",
      role: "Мама школьника",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face",
    },
    {
      text: "Было интересно попробовать свои силы и сравнить знания с ребятами из других школ Казахстана.",
      name: "Максим Ермеков",
      role: "Участник 11 класс",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face",
    },
    {
      text: "Хорошая возможность для школьников развивать логику и готовиться к экзаменам. Атмосфера была вдохновляющей.",
      name: "Светлана Жаксылыкова",
      role: "Мама участника",
      image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150&h=150&fit=crop&crop=face",
    },
    {
      text: "Маған олимпиада өте ұнады. Қиын тапсырмалар болды, бірақ соның арқасында көп нәрсе үйрендім.",
      name: "Аружан Калдыбек",
      role: "Қатысушы, 9 сынып",
      image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=150&h=150&fit=crop&crop=face",
    },
    {
      text: "Международный формат и возможность проявить себя на современном уровне — это ценный опыт для школьников.",
      name: "Иван Ким",
      role: "Папа ученицы",
      image: "https://images.unsplash.com/photo-1603415526960-f7e0328c63b1?w=150&h=150&fit=crop&crop=face",
    },
  ];

  const firstColumn = russianTestimonials.slice(0, 3);
  const secondColumn = russianTestimonials.slice(3, 6);
  const thirdColumn = russianTestimonials.slice(6, 9);

  const TestimonialsColumn = ({ testimonials, className, duration }: { testimonials: any[], className?: string, duration: number }) => (
    <div className={cn("flex flex-col gap-6", className)}>
      <motion.div
        animate={{ y: [0, -100 * testimonials.length] }}
        transition={{ duration, repeat: Infinity, ease: "linear" }}
        className="flex flex-col gap-6"
      >
        {[...testimonials, ...testimonials].map((testimonial, index) => (
          <div key={index} className="bg-card p-6 rounded-2xl shadow-sm border border-border w-80">
            <div className="space-y-4">
              <div className="flex text-primary">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="text-foreground italic">"{testimonial.text}"</p>
              <div className="flex items-center space-x-3">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <div className="font-display font-semibold text-foreground">{testimonial.name}</div>
                  <div className="font-sans text-sm text-muted-foreground">{testimonial.role}</div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  );

  return (
    <section className="py-24 bg-background relative overflow-hidden">
      {/* Educational Background Icons */}
      <div className="absolute inset-0 pointer-events-none">
        {testimonialsBackgroundIcons.map((item, index) => (
          <motion.div
            key={index}
            className="absolute text-primary font-bold select-none"
            style={{
              left: item.x,
              top: item.y,
              fontSize: item.size,
              opacity: item.opacity,
            }}
            initial={{ opacity: 0, scale: 0.2, rotate: -270 }}
            whileInView={{ 
              opacity: item.opacity, 
              scale: 1, 
              rotate: 0,
            }}
            viewport={{ once: true }}
            transition={{ 
              duration: 2.6,
              delay: item.delay,
              ease: "easeOut"
            }}
          >
            {item.icon}
          </motion.div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-4 mb-16"
        >
          <div className="flex justify-center mb-4">
            <div className="border py-1 px-4 rounded-lg text-sm font-semibold">Отзывы</div>
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">
            Что говорят о нас
          </h2>
          <p className="font-sans text-xl text-muted-foreground max-w-3xl mx-auto font-medium">
            Отзывы родителей, учеников и учителей о наших олимпиадах
          </p>
        </motion.div>

        <div className="flex justify-center gap-6 mt-10 [mask-image:linear-gradient(to_bottom,transparent,black_25%,black_75%,transparent)] max-h-[740px] overflow-hidden">
          <TestimonialsColumn testimonials={firstColumn} duration={15} />
          <TestimonialsColumn testimonials={secondColumn} className="hidden md:block" duration={19} />
          <TestimonialsColumn testimonials={thirdColumn} className="hidden lg:block" duration={17} />
        </div>
      </div>
    </section>
  );
}

// FAQ Section
function FAQ() {
  // Educational background icons for FAQ
  const faqBackgroundIcons = [
    { icon: '∑', x: '8%', y: '15%', size: '1.4rem', opacity: 0.04, delay: 0 },
    { icon: '∫', x: '92%', y: '20%', size: '1.2rem', opacity: 0.05, delay: 0.5 },
    { icon: 'π', x: '12%', y: '85%', size: '1rem', opacity: 0.04, delay: 1 },
    { icon: '√', x: '88%', y: '90%', size: '1.1rem', opacity: 0.05, delay: 1.5 },
    { icon: '∞', x: '5%', y: '50%', size: '0.9rem', opacity: 0.04, delay: 2 },
    { icon: 'α', x: '95%', y: '55%', size: '0.8rem', opacity: 0.05, delay: 2.5 },
    { icon: '∆', x: '15%', y: '30%', size: '1.2rem', opacity: 0.04, delay: 3 },
    { icon: 'θ', x: '85%', y: '70%', size: '0.9rem', opacity: 0.05, delay: 3.5 },
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "Кто может участвовать в олимпиаде?",
      answer: "Школьники 7-11 классов из любых стран мира. Возрастных ограничений нет."
    },
    {
      question: "Какова стоимость участия?",
      answer: "Участие в отборочном туре бесплатное И финале - 10,000 тенге."
    },
    {
      question: "На каком языке проводится олимпиада?",
      answer: "Задачи представлены на русском и английском языках на выбор участника."
    },
    {
      question: "Как проходит онлайн-тур?",
      answer: "Участники решают задачи в личном кабинете в течение отведённого времени."
    },
    {
      question: "Когда будут известны результаты?",
      answer: "Результаты отборочного тура - через 10 дней, финала - в течение недели."
    },
    {
      question: "Какие документы нужны для регистрации?",
      answer: "Заполненная анкета, согласие на участие от родителя, выписка из банка с кодом IBAN, копия свидетельства о рождении участника, копия удостоверения личности родителя"
    }
  ];

  return (
    <section id="faq" className="py-24 bg-background relative overflow-hidden">
      {/* Educational Background Icons */}
      <div className="absolute inset-0 pointer-events-none">
        {faqBackgroundIcons.map((item, index) => (
          <motion.div
            key={index}
            className="absolute text-primary font-bold select-none"
            style={{
              left: item.x,
              top: item.y,
              fontSize: item.size,
              opacity: item.opacity,
            }}
            initial={{ opacity: 0, scale: 0.3, rotate: -240 }}
            whileInView={{ 
              opacity: item.opacity, 
              scale: 1, 
              rotate: 0,
            }}
            viewport={{ once: true }}
            transition={{ 
              duration: 2.5,
              delay: item.delay,
              ease: "easeOut"
            }}
          >
            {item.icon}
          </motion.div>
        ))}
      </div>

      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-4 mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">
            Часто задаваемые вопросы
          </h2>
          <p className="font-sans text-xl text-muted-foreground font-medium">
            Ответы на популярные вопросы об олимпиаде
          </p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="bg-card rounded-2xl shadow-sm border border-border overflow-hidden"
            >
              <button
                className="w-full p-6 text-left flex items-center justify-between hover:bg-muted/30 transition-colors"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="font-display font-semibold text-foreground">{faq.question}</span>
                {openIndex === index ? (
                  <Minus className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                ) : (
                  <Plus className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                )}
              </button>
              {openIndex === index && (
                <div className="px-6 pb-6">
                  <p className="font-sans text-muted-foreground">{faq.answer}</p>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Final CTA Section
function FinalCTA() {
  // Educational background icons for final CTA
  const ctaBackgroundIcons = [
    { icon: '∑', x: '10%', y: '20%', size: '1.3rem', opacity: 0.06, delay: 0 },
    { icon: '∫', x: '90%', y: '25%', size: '1.1rem', opacity: 0.07, delay: 0.4 },
    { icon: 'π', x: '15%', y: '80%', size: '0.9rem', opacity: 0.06, delay: 0.8 },
    { icon: '√', x: '85%', y: '85%', size: '1rem', opacity: 0.07, delay: 1.2 },
    { icon: '∞', x: '7%', y: '50%', size: '0.8rem', opacity: 0.06, delay: 1.6 },
    { icon: 'α', x: '93%', y: '55%', size: '0.7rem', opacity: 0.07, delay: 2 },
  ];

  return (
    <section className="py-24 bg-primary">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-8"
        >
          <div className="space-y-4">
            <div className="inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold bg-primary-foreground/10 text-primary-foreground">
              Ограниченное время
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-black text-primary-foreground">
              Регистрация до 15 ноября 2025
            </h2>
            <p className="font-sans text-xl text-primary-foreground/80 max-w-2xl mx-auto font-medium">
              Места ограничены. Не упустите возможность участвовать в престижной международной олимпиаде.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            
  <a 
    href="https://wa.link/ueaydj" 
    target="_blank" 
    rel="noopener noreferrer"
    className="flex justify-center w-full sm:w-auto"
  >
    <ShimmerButton 
      className="text-lg px-10 py-4"
      background="rgba(0, 0, 0, 1)"
      shimmerDuration="2s"
    >
      <span className="text-white font-semibold relative z-10">
        Зарегистрироваться сейчас
      </span>
    </ShimmerButton>
  </a>

            <a 
              href="https://wa.link/7nna6a" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <Button 
                variant="outline" 
                size="lg" 
                className="border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10 text-lg px-12 py-4 h-auto"
              >
                Задать вопрос
              </Button>
            </a>
          </div>

          <div className="pt-8 text-primary-foreground/60 text-sm">
            Осталось мест: <span className="font-bold text-primary-foreground">47</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// Footer Component
function Footer() {
  const socialLinks = [
    { icon: Instagram, href: "https://instagram.com/yourusername", label: "Instagram" },
    { icon: Send, href: "https://t.me/yourusername", label: "Telegram" },
  ];

  return (
    <footer className="border-t border-border bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="py-16 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2 space-y-6">
            <motion.div 
              className="flex items-center space-x-3"
              whileHover={{ scale: 1.02 }}
            >
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                <Infinity className="h-6 w-6 text-primary-foreground" />
              </div>
              <span className="font-display text-xl font-bold text-foreground">
                Infinity Olympiads
              </span>
            </motion.div>
            <p className="font-sans text-muted-foreground max-w-md">
              Международные олимпиады по математике для школьников. Развиваем таланты, открываем возможности.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-accent transition-colors"
                  aria-label={social.label}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <social.icon className="h-5 w-5" />
                </motion.a>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-display text-lg font-bold text-foreground">Документы</h3>
            <nav className="flex flex-col space-y-3">
              <a 
                href="/Публичная оферта.pdf" 
                target="_blank" 
                rel="noopener noreferrer"
                className="font-sans text-muted-foreground hover:text-primary transition-colors"
              >
                Публичная оферта
              </a>
              <a 
                href="/Политика конфиденциальности.pdf" 
                target="_blank" 
                rel="noopener noreferrer"
                className="font-sans text-muted-foreground hover:text-primary transition-colors"
              >
                Политика конфиденциальности
              </a>
              <a 
                href="/Правила возврата.pdf" 
                target="_blank" 
                rel="noopener noreferrer"
                className="font-sans text-muted-foreground hover:text-primary transition-colors"
              >
                Правила возврата
              </a>
              <a 
                href="/Правила.pdf" 
                target="_blank" 
                rel="noopener noreferrer"
                className="font-sans text-muted-foreground hover:text-primary transition-colors"
              >
                Правила Олимпиад
              </a>
            </nav>
          </div>

          <div className="space-y-4">
            <h3 className="font-display text-lg font-bold text-foreground">Контакты</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-muted-foreground">
                <Mail className="h-4 w-4" />
                <span className="font-mono text-sm">infinityolympiads@proton.me</span>
              </div>
              <div className="flex items-center space-x-3 text-muted-foreground">
                <Phone className="h-4 w-4" />
                <span className="font-mono text-sm">+7 775 690 0277</span>
              </div>
              <div className="flex items-center space-x-3 text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span className="font-sans text-sm">Алматы, Казахстан</span>
              </div>
            </div>
          </div>
        </div>

        {/* Legal Documents */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-wrap justify-center gap-6 text-sm">
            <a 
              href="/Публичная офферта.pdf" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-white/70 hover:text-white transition-colors duration-200"
            >
              Публичная оферта
            </a>
            <a 
              href="/Политика конфиденциальности.pdf" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-white/70 hover:text-white transition-colors duration-200"
            >
              Политика конфиденциальности
            </a>
            <a 
              href="/Правила возврата.pdf" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-white/70 hover:text-white transition-colors duration-200"
            >
              Правила возврата и переноса участия
            </a>
            <a 
              href="/Правила.pdf" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-white/70 hover:text-white transition-colors duration-200"
            >
              Правила проведения Олимпиады
            </a>
          </div>
        </div>

        <div className="py-8 border-t border-border flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="font-sans text-muted-foreground text-sm">
            © 2025 Infinity Olympiads. Все права защищены
          </div>
          <div className="flex space-x-6">
            <a href="#" className="font-sans text-muted-foreground hover:text-primary transition-colors text-sm">
             
            </a>
            <a href="#" className="font-sans text-muted-foreground hover:text-primary transition-colors text-sm">
            
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

// Main App Component
function App() {
  return (
    <>
      <TubelightNavbar />
      <main>
        <Hero />
        <TrustBar />
        <InteractiveFeatures />
        <FeaturedEvent />
        <Benefits />
        <Prizes />
        <Timeline />
        <NewTestimonials />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}

export default App;