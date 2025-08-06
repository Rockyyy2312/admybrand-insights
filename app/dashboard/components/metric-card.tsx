"use client";

import { motion } from "framer-motion";
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Users,
  Target,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface MetricCardProps {
  title: string;
  value: string;
  change: string;
  changeType: "positive" | "negative";
  icon: React.ReactNode;
  delay: number;
  gradient: string;
}

export default function MetricCard({
  title,
  value,
  change,
  changeType,
  icon,
  delay,
  gradient,
}: MetricCardProps) {
  const isPositive = changeType === "positive";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: 0.6,
        delay: delay * 0.1,
        type: "spring",
        stiffness: 100,
      }}
      whileHover={{
        scale: 1.05,
        rotateY: 5,
        boxShadow: "0 20px 40px rgba(0,0,0,0.3)",
      }}
      className="group"
    >
      <Card className="relative overflow-hidden border-0 shadow-xl bg-gradient-to-br from-slate-900 to-black dark:from-slate-800 dark:to-black text-white transition-all duration-300">
        {/* Subtle gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-800/50 to-black/50 dark:from-slate-700/50 dark:to-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Floating particles */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-white/40 rounded-full"
              animate={{
                x: [0, 100, 0],
                y: [0, -50, 0],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: i * 0.5,
                ease: "easeInOut",
              }}
              style={{
                left: `${20 + i * 30}%`,
                top: `${30 + i * 20}%`,
              }}
            />
          ))}
        </div>

        <CardContent className="p-6 relative z-10">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <motion.p
                className="text-sm font-semibold text-white mb-2"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: delay * 0.1 + 0.2 }}
              >
                {title}
              </motion.p>

              <motion.div
                className="flex items-baseline space-x-2"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: delay * 0.1 + 0.3 }}
              >
                <span className="text-3xl font-bold text-white">{value}</span>

                <motion.div
                  className={`flex items-center space-x-1 px-3 py-1.5 rounded-full text-xs font-semibold ${
                    isPositive
                      ? "bg-green-600 text-white"
                      : "bg-red-600 text-white"
                  }`}
                  animate={{
                    scale: [1, 1.1, 1],
                    rotate: isPositive ? [0, 5, 0] : [0, -5, 0],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: delay * 0.1 + 0.5,
                  }}
                >
                  {isPositive ? (
                    <TrendingUp className="w-3 h-3" />
                  ) : (
                    <TrendingDown className="w-3 h-3" />
                  )}
                  <span>{change}</span>
                </motion.div>
              </motion.div>
            </div>

            <motion.div
              className="flex-shrink-0"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                delay: delay * 0.1 + 0.4,
                type: "spring",
                stiffness: 200,
              }}
              whileHover={{
                rotate: 360,
                scale: 1.2,
              }}
            >
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm border border-white/30">
                {icon}
              </div>
            </motion.div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
