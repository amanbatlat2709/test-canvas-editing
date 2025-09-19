import { useEffect, useRef } from "react";
const fabric = require('fabric')
import './TestingCanvas.module.css';
export default function TestingCanvas() {
  const fabricCanvasRef = useRef(null);
  const canvasElRef = useRef(null);

  useEffect(() => {
    if (!canvasElRef.current) return;

    const canvas = new fabric.Canvas(canvasElRef.current, {
      width: 800,
      height: 500,
      backgroundColor: "#f3f3f3",
    });

    fabricCanvasRef.current = canvas;

    return () => {
      canvas.dispose();
    };
  }, []);

  const handleAddRect = () => {
    if (!fabricCanvasRef.current) return;

    const rect = new fabric.Rect({
      left: 80,
      top: 80,
      width: 120,
      height: 100,
      fill: "#3498db",
      stroke: "black",
      strokeWidth: 1,
    });

    fabricCanvasRef.current.add(rect);
  };

  const handleAddText = () => {
    if (!fabricCanvasRef.current) return;

    const text = new fabric.Textbox("Edit me", {
      left: 200,
      top: 200,
      fontSize: 18,
      fill: "#2c3e50",
    });

    fabricCanvasRef.current.add(text);
  };

  const handleDelete = () => {
    if (!fabricCanvasRef.current) return;

    const active = fabricCanvasRef.current.getActiveObject();
    if (active) {
      fabricCanvasRef.current.remove(active);
    }
  };

  return (
    <div className="canvas-wrapper">
      <div className="toolbar">
        <button onClick={handleAddRect} style={{margin:"20px"}}>Add Rectangle</button>
        <button onClick={handleAddText} style={{margin:"20px"}}>Add Text</button>
        <button onClick={handleDelete}  style={{margin:"20px"}}>Delete Selected</button>
      </div>

      <canvas ref={canvasElRef} />
    </div>
  );
}
