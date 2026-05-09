
"use client"

import React, { useRef, useEffect, useState } from 'react';
import { Button } from './ui/button';
import { Eraser, Pencil, Trash2 } from 'lucide-react';

interface DrawingCanvasProps {
  initialData?: string;
  onChange: (data: string) => void;
  className?: string;
}

export function DrawingCanvas({ initialData, onChange, className }: DrawingCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [tool, setTool] = useState<'pencil' | 'eraser'>('pencil');

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (initialData) {
      const img = new Image();
      img.src = initialData;
      img.onload = () => ctx.drawImage(img, 0, 0);
    } else {
      ctx.fillStyle = 'white';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
  }, []);

  const startDrawing = (e: React.MouseEvent | React.TouchEvent) => {
    setIsDrawing(true);
    draw(e);
  };

  const stopDrawing = () => {
    setIsDrawing(false);
    const canvas = canvasRef.current;
    if (canvas) {
      onChange(canvas.toDataURL());
    }
  };

  const draw = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = ('touches' in e ? e.touches[0].clientX : e.clientX) - rect.left;
    const y = ('touches' in e ? e.touches[0].clientY : e.clientY) - rect.top;

    ctx.lineWidth = tool === 'pencil' ? 2 : 20;
    ctx.lineCap = 'round';
    ctx.strokeStyle = tool === 'pencil' ? '#2297CE' : 'white';

    if (isDrawing) {
      ctx.lineTo(x, y);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x, y);
    }
  };

  const clear = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.fillStyle = 'white';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    onChange(canvas.toDataURL());
  };

  return (
    <div className={`space-y-2 border rounded-lg p-2 bg-white shadow-sm ${className}`}>
      <div className="flex gap-2 mb-2 border-b pb-2">
        <Button 
          variant={tool === 'pencil' ? 'default' : 'outline'} 
          size="sm" 
          onClick={() => setTool('pencil')}
        >
          <Pencil className="w-4 h-4 mr-1" /> Lápis
        </Button>
        <Button 
          variant={tool === 'eraser' ? 'default' : 'outline'} 
          size="sm" 
          onClick={() => setTool('eraser')}
        >
          <Eraser className="w-4 h-4 mr-1" /> Borracha
        </Button>
        <Button variant="ghost" size="sm" onClick={clear}>
          <Trash2 className="w-4 h-4 mr-1" /> Limpar
        </Button>
      </div>
      <canvas
        ref={canvasRef}
        width={600}
        height={300}
        onMouseDown={startDrawing}
        onMouseUp={stopDrawing}
        onMouseMove={draw}
        onTouchStart={startDrawing}
        onTouchEnd={stopDrawing}
        onTouchMove={draw}
        className="w-full cursor-crosshair touch-none"
      />
    </div>
  );
}
