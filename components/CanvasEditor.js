import { useEffect, useRef } from "react";
import { fabric } from "fabric";

export default function CanvasEditor() {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = new fabric.Canvas(canvasRef.current, {
      width: 800,
      height: 500,
      backgroundColor: "#f3f3f3",
    });

    const rect = new fabric.Rect({
      left: 100,
      top: 100,
      fill: "blue",
      width: 100,
      height: 100,
    });

    canvas.add(rect);

    return () => canvas.dispose();
  }, []);

  return <canvas ref={canvasRef} />;
}
