import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Sparkles, Zap, Shield, BarChart3, ArrowRight } from 'lucide-react';

const features = [
  { icon: Sparkles, title: 'AI-Powered Corrections', description: 'Advanced grammar and style corrections using cutting-edge AI models.' },
  { icon: Zap, title: 'Instant Improvements', description: 'Get your essay improved in seconds with detailed suggestions.' },
  { icon: Shield, title: 'Secure & Private', description: 'Your essays are processed securely and never stored without permission.' },
  { icon: BarChart3, title: 'Writing Score', description: 'Receive a detailed writing score from 0-100 with breakdown.' },
];

const HeroSection = () => (
  <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 gradient-bg-subtle">
    <div className="relative z-10 text-center max-w-3xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium mb-6 bg-primary/10 text-primary border border-primary/20">
          ✨ Powered by Advanced AI
        </span>
      </motion.div>

      <motion.h1
        className="text-5xl md:text-6xl font-bold leading-tight mb-6 text-foreground"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        Transform Your Writing{' '}
        <span className="gradient-text">With AI</span>
      </motion.h1>

      <motion.p
        className="text-lg text-muted-foreground max-w-xl mx-auto mb-10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        Submit your essay and get instant grammar corrections, clarity improvements, 
        vocabulary suggestions, and a comprehensive writing score.
      </motion.p>

      <motion.div
        className="flex flex-col sm:flex-row gap-4 justify-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        <Link to="/auth">
          <Button variant="hero" size="xl">
            Start Improving Now <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </Link>
        <Button variant="glass" size="xl" onClick={() => document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' })}>
          See Demo
        </Button>
      </motion.div>
    </div>
  </section>
);

const FeaturesSection = () => (
  <section className="py-24 px-4 bg-background">
    <div className="max-w-5xl mx-auto">
      <motion.h2
        className="text-3xl md:text-4xl font-bold text-center mb-4 text-foreground"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        Why Choose <span className="gradient-text">AI Essay Improver</span>
      </motion.h2>
      <motion.p
        className="text-muted-foreground text-center mb-16 max-w-lg mx-auto"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
      >
        Powerful features designed to elevate your writing to the next level.
      </motion.p>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((feature, i) => (
          <motion.div
            key={feature.title}
            className="clean-card p-6 hover:shadow-lg transition-shadow duration-200"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
          >
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
              <feature.icon className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-semibold text-lg mb-2 text-foreground">{feature.title}</h3>
            <p className="text-muted-foreground text-sm">{feature.description}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const DemoSection = () => (
  <section id="demo" className="py-24 px-4 bg-muted/50">
    <div className="max-w-4xl mx-auto">
      <motion.h2
        className="text-3xl md:text-4xl font-bold text-center mb-16 text-foreground"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        See the <span className="gradient-text">Difference</span>
      </motion.h2>

      <div className="grid md:grid-cols-2 gap-8">
        <motion.div
          className="clean-card p-6"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="font-semibold text-destructive mb-3">Before</h3>
          <p className="text-muted-foreground leading-relaxed">
            "The student didnt study good for the test and they failed it badly. 
            There marks was very low and the teacher was not happy with the results 
            that was given to him."
          </p>
        </motion.div>

        <motion.div
          className="clean-card p-6 border-primary/30"
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="font-semibold text-accent mb-3">After ✨</h3>
          <p className="text-foreground leading-relaxed">
            "The student didn't study well for the test and consequently failed it. 
            Their marks were very low, and the teacher was dissatisfied with the 
            results that were presented to him."
          </p>
        </motion.div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="border-t border-border py-10 px-4 bg-background">
    <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
      <div className="flex items-center gap-2">
        <Sparkles className="h-5 w-5 text-primary" />
        <span className="font-bold text-lg text-foreground">AI Essay Improver</span>
      </div>
      <p className="text-muted-foreground text-sm">© 2026 AI Essay Improver. All rights reserved.</p>
    </div>
  </footer>
);

const LandingPage = () => (
  <div className="min-h-screen bg-background">
    <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-sm border-b border-border">
      <div className="max-w-5xl mx-auto flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-primary" />
          <span className="font-bold text-lg text-foreground">AI Essay Improver</span>
        </div>
        <Link to="/auth">
          <Button variant="hero" size="sm">Get Started</Button>
        </Link>
      </div>
    </nav>
    <HeroSection />
    <FeaturesSection />
    <DemoSection />
    <Footer />
  </div>
);

export default LandingPage;
