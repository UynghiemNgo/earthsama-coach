import { motion } from "framer-motion";

export default function Mascot({ speaking }) {
  return (
    <motion.img
      src="/mascot.png"
      alt="Mascot"
      style={{ width: "120px", borderRadius: "50%" }}
      animate={speaking ? { scale: [1, 1.05, 1] } : { scale: 1 }}
      transition={{ repeat: speaking ? Infinity : 0, duration: 1.2 }}
    />
  );
}