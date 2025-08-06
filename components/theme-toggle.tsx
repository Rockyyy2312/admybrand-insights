"use client";

import { useTheme } from "next-themes";
import { motion } from "framer-motion";
import { Sun, Moon, Monitor } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function ThemeToggle() {
  const { setTheme, theme } = useTheme();

  const getCurrentIcon = () => {
    switch (theme) {
      case "light":
        return <Sun className="h-4 w-4" />;
      case "dark":
        return <Moon className="h-4 w-4" />;
      default:
        return <Monitor className="h-4 w-4" />;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <motion.div
            whileHover={{ scale: 1.05, rotate: 5 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.2 }}
          >
            <Button
              variant="outline"
              size="icon"
              className="relative overflow-hidden bg-gradient-to-r from-white to-slate-50 dark:from-slate-800 dark:to-slate-900 border-0 shadow-lg"
            >
              {/* Animated background gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/10 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300" />
              
              {/* Floating particles */}
              <div className="absolute inset-0 overflow-hidden">
                {[...Array(2)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-1 h-1 bg-blue-500/30 rounded-full"
                    animate={{
                      x: [0, 20, 0],
                      y: [0, -10, 0],
                      opacity: [0, 1, 0],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: i * 0.5,
                      ease: "easeInOut"
                    }}
                    style={{
                      left: `${30 + i * 40}%`,
                      top: `${40 + i * 20}%`,
                    }}
                  />
                ))}
              </div>
              
              <motion.div
                className="relative z-10"
                animate={{ 
                  rotate: theme === "dark" ? 180 : 0,
                  scale: [1, 1.1, 1]
                }}
                transition={{ 
                  duration: 0.5,
                  type: "spring",
                  stiffness: 200
                }}
              >
                {getCurrentIcon()}
              </motion.div>
            </Button>
          </motion.div>
        </DropdownMenuTrigger>
        <DropdownMenuContent 
          align="end"
          className="bg-white dark:bg-slate-800 border-0 shadow-xl backdrop-blur-sm"
          style={{
            background: "linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.9) 100%)",
          }}
        >
          <DropdownMenuItem 
            onClick={() => setTheme("light")}
            className="cursor-pointer hover:bg-gradient-to-r hover:from-yellow-50 hover:to-orange-50 dark:hover:from-yellow-900/20 dark:hover:to-orange-900/20"
          >
            <motion.div
              className="flex items-center space-x-2"
              whileHover={{ x: 5 }}
              transition={{ duration: 0.2 }}
            >
              <Sun className="h-4 w-4 text-yellow-500" />
              <span>Light</span>
            </motion.div>
          </DropdownMenuItem>
          <DropdownMenuItem 
            onClick={() => setTheme("dark")}
            className="cursor-pointer hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 dark:hover:from-blue-900/20 dark:hover:to-purple-900/20"
          >
            <motion.div
              className="flex items-center space-x-2"
              whileHover={{ x: 5 }}
              transition={{ duration: 0.2 }}
            >
              <Moon className="h-4 w-4 text-blue-500" />
              <span>Dark</span>
            </motion.div>
          </DropdownMenuItem>
          <DropdownMenuItem 
            onClick={() => setTheme("system")}
            className="cursor-pointer hover:bg-gradient-to-r hover:from-green-50 hover:to-teal-50 dark:hover:from-green-900/20 dark:hover:to-teal-900/20"
          >
            <motion.div
              className="flex items-center space-x-2"
              whileHover={{ x: 5 }}
              transition={{ duration: 0.2 }}
            >
              <Monitor className="h-4 w-4 text-green-500" />
              <span>System</span>
            </motion.div>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </motion.div>
  );
} 