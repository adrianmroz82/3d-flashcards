"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

interface Props {
  front: string;
  back: string;
  iconSrc: string;
}

export default function Flashcard({ front, back, iconSrc }: Props) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="perspective">
      <motion.div
        className="relative h-64 w-96 cursor-pointer"
        onClick={() => setFlipped(!flipped)}
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{
          type: "spring",
          stiffness: 120,
          damping: 14,
        }}
        style={{ transformStyle: "preserve-3d" }}>
        <div className="card-face bg-linear-to-br from-indigo-500 to-purple-600 select-none">
          {iconSrc && (
            <div className="absolute top-4 left-4 rounded-lg border-2  ">
              <Image src={iconSrc} alt="x" height={60} width={60} priority />
            </div>
          )}

          <h2 className="text-2xl font-semibold text-center px-6">{front}</h2>
          <p className="mt-2 text-sm opacity-80">Click to flip</p>
        </div>

        <div className="card-face rotate-y-180 bg-linear-to-br from-emerald-500 to-teal-600 select-none">
          {iconSrc && (
            <div className="absolute top-4 left-4 rounded-lg border-2  ">
              <Image src={iconSrc} alt="x" height={60} width={60} priority />
            </div>
          )}

          <h2 className="text-2xl font-semibold text-center px-6">{back}</h2>
        </div>
      </motion.div>
    </div>
  );
}
