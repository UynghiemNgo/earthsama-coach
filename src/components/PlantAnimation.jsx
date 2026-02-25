import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function PlantAnimation() {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const timer1 = setTimeout(() => setStage(1), 800);
    const timer2 = setTimeout(() => setStage(2), 1600);
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  const stages = ["🌱", "🌿", "🌳"];

  return (
    <motion.div
      initial={{ scale: 0.5, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.8 }}
      style={{ fontSize: "80px", textAlign: "center" }}
    >
      {stages[stage]}
    </motion.div>
  );
}