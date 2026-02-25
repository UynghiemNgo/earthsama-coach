import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function UpdateDemo() {
  const [height, setHeight] = useState(0);

  useEffect(() => {
    let h = 0;
    const interval = setInterval(() => {
      h += 0.1;
      setHeight(h.toFixed(1));
      if (h >= 2.5) clearInterval(interval);
    }, 100);

    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <div style={{ fontSize: "80px" }}>🌳</div>

      <motion.div
        initial={{ width: 0 }}
        animate={{ width: "100%" }}
        transition={{ duration: 2 }}
        style={{
          height: "6px",
          background: "#66BB6A",
          marginTop: "10px"
        }}
      />

      <div style={{ marginTop: "10px", fontSize: "20px" }}>
        Height: {height}m
      </div>
    </div>
  );
}