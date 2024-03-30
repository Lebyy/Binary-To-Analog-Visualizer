// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import type { NextApiRequest, NextApiResponse } from "next";
const { createCanvas } = require("@napi-rs/canvas");

type Data = {
  image?: string;
  width?: number;
  height?: number;
  error?: string;
};

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<Data>
) {
  let bitStream = req.query.bitStream as any;
  if (!bitStream) {
    res.status(400).json({ error: "No bitstream provided" });
    return;
  }

  bitStream = bitStream.replace(/\s/g, "").split("");

  bitStream = bitStream.map((bit: string) => parseInt(bit));

  if (bitStream.length > 1000) {
    res.status(400).json({ error: "Bitstream must be less than 1000 bits" });
    return;
  }

  // Check if bit stream only contains 0s and 1s
  for (let i = 0; i < bitStream.length; i++) {
    if (bitStream[i] !== 0 && bitStream[i] !== 1) {
      res.status(400).json({ error: "Bitstream must only contain 0s and 1s" });
      return;
    }
  }

  // Create a canvas large enough to fit the entire bit stream, 200 pixels per bit and 3 sine waves per bit.
  const canvas = createCanvas(bitStream.length * 200, 6 * 500);
  const ctx = canvas.getContext("2d");
  ctx.lineWidth = 10;
  ctx.strokeStyle = "#FFFFFF";
  ctx.fillStyle = "#03a9f4";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fontWeight = "bold";
  ctx.fontFamily = "Helvetica";
  ctx.font = "30px Helvetica";
  ctx.shadowColor = "#000000";
  ctx.shadowBlur = 10;
  ctx.shadowOffsetX = 5;
  ctx.shadowOffsetY = 5;
  ctx.lineJoin = "round";
  ctx.lineCap = "round";

  for (let i = 0; i < bitStream.length; i++) {
    const x = i * 200;
    const y = 100;

    ctx.beginPath();
    ctx.setLineDash([10, 15]);
    ctx.moveTo(x + 200, y);
    ctx.lineTo(x + 200, canvas.height);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  for (let i = 0; i < bitStream.length; i++) {
    const x = i * 200;
    const y = 100;
    const height = 100;
    const bit = bitStream[i];

    if (bit === 1) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x, y - height);
      ctx.lineTo(x + 200, y - height);
      ctx.lineTo(x + 200, y);
      ctx.fillText(bit === 1 ? "1" : "0", x + 100, y - 50);
      ctx.stroke();
    } else {
      // Create a line
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + 200, y);
      ctx.fillText(bit === 1 ? "1" : "0", x + 100, y + 50);
      ctx.stroke();
    }

    // Draw a circle at the end of the line
    ctx.beginPath();
    ctx.arc(x + 200, y, 10, 0, 2 * Math.PI);
    ctx.stroke();

    // Write "Data" at the bottom of the rectangles, make sure it is centered.
    ctx.fillText("Data", bitStream.length * 100, 200);
  }

  // Drawing the Digital Clock, it should contain both 1s and 0s in one round.
  for (let i = 0; i < bitStream.length; i++) {
    const x = i * 200;
    const y = 400;
    const height = 100;

    // Draw a 1 and 0 both, allocate half of the space for 1 and half for 0.
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x, y - height);
    ctx.lineTo(x + 100, y - height);
    ctx.lineTo(x + 100, y);
    ctx.fillText("1", x + 50, y - 50);
    ctx.stroke();

    // For 0 just draw a line to the right
    ctx.beginPath();
    ctx.moveTo(x + 100, y);
    ctx.lineTo(x + 200, y);
    ctx.fillText("0", x + 150, y + 50);
    ctx.stroke();

    // Draw a circle at the end of the line
    ctx.beginPath();
    ctx.arc(x + 200, y, 10, 0, 2 * Math.PI);
    ctx.stroke();

    // Write "Digital Clock" at the bottom of the rectangles, make sure it is centered.
    ctx.fillText("Digital Clock", bitStream.length * 100, 500);
  }

  // Drawing the UniPolar NRZ signal - Digital Signal, Not sine wave but a binary signal
  for (let i = 0; i < bitStream.length; i++) {
    const x = i * 200;
    const y = 700;
    const height = 100;
    const bit = bitStream[i];

    if (bit === 1) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x, y - height);
      ctx.lineTo(x + 200, y - height);
      ctx.lineTo(x + 200, y);
      ctx.fillText(bit === 1 ? "1" : "0", x + 100, y - 50);
      ctx.stroke();
    } else {
      // Create a line
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + 200, y);
      ctx.fillText(bit === 1 ? "1" : "0", x + 100, y + 50);
      ctx.stroke();
    }

    // Draw a circle at the end of the line
    ctx.beginPath();
    ctx.arc(x + 200, y, 10, 0, 2 * Math.PI);
    ctx.stroke();

    // Write "UniPolar NRZ Signal" at the bottom of the rectangles, make sure it is centered.
    ctx.fillText("UniPolar NRZ Signal", bitStream.length * 100, 800);
  }

  // Drawing the UniPolar RZ signal - Digital Signal, Not sine wave but a binary signal
  for (let i = 0; i < bitStream.length; i++) {
    const x = i * 200;
    const y = 1000;
    const height = 100;
    const bit = bitStream[i];

    // In UniPolar RZ, the signal is high for half of the time and low for the other half.
    // We work on clock here, where there is one we copy the digital clock as it is, and where there is 0 we draw a line.
    if (bit === 1) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x, y - height);
      ctx.lineTo(x + 100, y - height);
      ctx.lineTo(x + 100, y);
      ctx.fillText("1", x + 50, y - 50);
      ctx.stroke();

      // For 0 just draw a line to the right
      ctx.beginPath();
      ctx.moveTo(x + 100, y);
      ctx.lineTo(x + 200, y);
      ctx.fillText("0", x + 150, y + 50);
      ctx.stroke();
    } else {
      // Create a line
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + 200, y);
      ctx.fillText(bit === 1 ? "1" : "0", x + 100, y + 50);
      ctx.stroke();
    }

    // Draw a circle at the end of the line
    ctx.beginPath();
    ctx.arc(x + 200, y, 10, 0, 2 * Math.PI);
    ctx.stroke();

    // Write "UniPolar RZ Signal" at the bottom of the rectangles, make sure it is centered.
    ctx.fillText("UniPolar RZ Signal", bitStream.length * 100, 1100);
  }

  // Drawing the Polar NRZ signal - Digital Signal, Not sine wave but a binary signal
  for (let i = 0; i < bitStream.length; i++) {
    const x = i * 200;
    const y = 1300;
    const bit = bitStream[i];

    // Now copy the UniPolar NRZ signal, but make sure to draw it at the height of 2x the height of the previous signals.
    if (bit === 1) {
      ctx.beginPath();
      ctx.moveTo(x, y + 100); 
      ctx.lineTo(x, y - 100);
      ctx.lineTo(x + 200, y - 100);
      ctx.lineTo(x + 200, y + 100);
      ctx.fillText(bit === 1 ? "1" : "0", x + 100, y - 50);
      ctx.stroke();
    } else {
      // Create a line
      ctx.beginPath();
      ctx.moveTo(x, y + 100);
      ctx.lineTo(x + 200, y + 100);
      ctx.fillText(bit === 1 ? "1" : "0", x + 100, y + 50);
      ctx.stroke();
    }

    // In Polar NRZ, it will be the same as UniPolar NRZ, but the signal will be amplified. So draw extra parameters for V, 0, -V.
    // Draw V, 0, -V first on the left side extreme, and save the height, basically we occupy 2x the height from previous signals.
    // Check if its the first iteration, then only write V, 0, -V
 
    if(i === 0) {
      ctx.fillText("V", x + 20, y - 100);
      ctx.fillText("0", x + 20, y);
      ctx.fillText("-V", x + 20, y + 100);
    }

    // Draw a circle at the end of the line
    ctx.beginPath();
    ctx.arc(x + 200, y + 100, 10, 0, 2 * Math.PI);
    ctx.stroke();

    // Write "Polar NRZ Signal" at the bottom of the rectangles, make sure it is centered.
    ctx.fillText("Polar NRZ Signal", bitStream.length * 100, 1450);
  }

  // Drawing the Polar RZ signal - Digital Signal, Not sine wave but a binary signal
  for (let i = 0; i < bitStream.length; i++) {
    const x = i * 200;
    const y = 1600;
    const height = 100;
    const bit = bitStream[i];

    // In Polar RZ signal, the digital clock is copied as it is for the 1 and for 0 it is copied as it is but it is inverted.
    if (bit === 1) {
      ctx.beginPath();
      ctx.moveTo(x, y);
     ctx.lineTo(x, y - height);
    ctx.lineTo(x + 100, y - height);
    ctx.lineTo(x + 100, y);
    ctx.fillText("1", x + 50, y - 50);
    ctx.stroke();

    // For 0 just draw a line to the right
    ctx.beginPath();
    ctx.moveTo(x + 100, y);
    ctx.lineTo(x + 200, y);
    ctx.fillText("0", x + 150, y + 50);
    ctx.stroke();
    } else {
      // Draw the reverse of the digital clock
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x, y + height);
      ctx.lineTo(x + 100, y + height);
      ctx.lineTo(x + 100, y);
      ctx.fillText("0", x + 50, y + 50);
      ctx.stroke();

      // For 1 just draw a line to the right
      ctx.beginPath();
      ctx.moveTo(x + 100, y);
      ctx.lineTo(x + 200, y);
      ctx.fillText("1", x + 150, y - 50);
      ctx.stroke();

    }

    if(i === 0) {
      ctx.fillText("V", x + 20, y - 100);
      ctx.fillText("0", x + 20, y);
      ctx.fillText("-V", x + 20, y + 100);
    }

    // Draw a circle at the end of the line
    ctx.beginPath();
    ctx.arc(x + 200, y, 10, 0, 2 * Math.PI);
    ctx.stroke();

    // Write "Polar RZ Signal" at the bottom of the rectangles, make sure it is centered.
    ctx.fillText("Polar RZ Signal", bitStream.length * 100, 1750);
  }

  // Drawing the Bipolar NRZ signal - Digital Signal, Not sine wave but a binary signal
  // In Bipolar NRZ, the first one is copied as it is, and the next one is inverted, then the next one is copied as it is, and the next one is inverted it follows a toggle pattern.
  // And for 0 it is just a line.
  for (let i = 0; i < bitStream.length; i++) {
    const x = i * 200;
    const y = 1900;
    const height = 100;
    const bit = bitStream[i];

    if (bit === 1) {
      // Check if the array contains 1, and the previous ones count is even or odd, if even then copy as it is, if odd then invert.
      if (bitStream.slice(0, i).filter((bit: number) => bit === 1).length % 2 === 0) {
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x, y - height);
        ctx.lineTo(x + 200, y - height);
        ctx.lineTo(x + 200, y);
        ctx.fillText(bit === 1 ? "1" : "0", x + 100, y - 50);
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x, y + height);
        ctx.lineTo(x + 200, y + height);
        ctx.lineTo(x + 200, y);
        ctx.fillText(bit === 1 ? "1" : "0", x + 100, y + 50);
        ctx.stroke();
      }
    } else {
      // Create a line
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + 200, y);
      ctx.fillText(bit === 1 ? "1" : "0", x + 100, y + 50);
      ctx.stroke();
    }

    // In Bipolar NRZ, it will be the same as Polar NRZ, but the signal will be amplified. So draw extra parameters for V, 0, -V.
    // Draw V, 0, -V first on the left side extreme, and save the height, basically we occupy 2x the height from previous signals.
    // Check if its the first iteration, then only write V, 0, -V
    if(i === 0) {
      ctx.fillText("V", x + 20, y - 100);
      ctx.fillText("0", x + 20, y);
      ctx.fillText("-V", x + 20, y + 100);
    }

    // Draw a circle at the end of the line
    ctx.beginPath();
    ctx.arc(x + 200, y, 10, 0, 2 * Math.PI);
    ctx.stroke();

    // Write "Bipolar NRZ Signal" at the bottom of the rectangles, make sure it is centered.
    ctx.fillText("Bipolar NRZ Signal", bitStream.length * 100, 2050);
  }

  // Drawing the Bipolar RZ signal - Digital Signal, Not sine wave but a binary signal
  // Same logic as Bipolar NRZ but instead of copying the data signal we copy the clock signal.
  for (let i = 0; i < bitStream.length; i++) {
    const x = i * 200;
    const y = 2200;
    const height = 100;
    const bit = bitStream[i];

    if (bit === 1) {
      // Check if the array contains 1, and the previous ones count is even or odd, if even then copy as it is, if odd then invert.
      if (bitStream.slice(0, i).filter((bit: number) => bit === 1).length % 2 === 0) {
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x, y - height);
        ctx.lineTo(x + 100, y - height);
        ctx.lineTo(x + 100, y);
        ctx.fillText("1", x + 50, y - 50);
        ctx.stroke();

        // For 0 just draw a line to the right
        ctx.beginPath();
        ctx.moveTo(x + 100, y);
        ctx.lineTo(x + 200, y);
        ctx.fillText("0", x + 150, y + 50);
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x, y + height);
        ctx.lineTo(x + 100, y + height);
        ctx.lineTo(x + 100, y);
        ctx.fillText("1", x + 50, y + 50);
        ctx.stroke();

        // For 0 just draw a line to the right
        ctx.beginPath();
        ctx.moveTo(x + 100, y);
        ctx.lineTo(x + 200, y);
        ctx.fillText("0", x + 150, y - 50);
        ctx.stroke();
      }
    } else {
      // Draw a line
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + 200, y);
      ctx.fillText("0", x + 100, y + 50);
      ctx.stroke();
    }

    if(i === 0) {
      ctx.fillText("V", x + 20, y - 100);
      ctx.fillText("0", x + 20, y);
      ctx.fillText("-V", x + 20, y + 100);
    }

    // Draw a circle at the end of the line
    ctx.beginPath();
    ctx.arc(x + 200, y, 10, 0, 2 * Math.PI);
    ctx.stroke();

    // Write "Bipolar RZ Signal" at the bottom of the rectangles, make sure it is centered.
    ctx.fillText("Bipolar RZ Signal", bitStream.length * 100, 2350);
  }

  // Drawing the Manchester signal - Digital Signal, Not sine wave but a binary signal
  // In Manchester, we copy the clock signal for 1 as it is, but it is mirrored for 0.
  for (let i = 0; i < bitStream.length; i++) {
    const x = i * 200;
    const y = 2500;
    const height = 100;
    const bit = bitStream[i];

    if (bit === 1) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x, y - height);
      ctx.lineTo(x + 100, y - height);
      ctx.lineTo(x + 100, y);
      ctx.fillText("1", x + 50, y - 50);
      ctx.stroke();

      // For 0 just draw a line to the right
      ctx.beginPath();
      ctx.moveTo(x + 100, y);
      ctx.lineTo(x + 200, y);
      ctx.fillText("0", x + 150, y + 50);
      ctx.stroke();
    } else {
      // Draw a line
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + 100, y);
      ctx.lineTo(x + 100, y - height);
      ctx.lineTo(x + 200, y - height);
      ctx.lineTo(x + 200, y);
      ctx.fillText("0", x + 50, y + 50);
      ctx.stroke();

      // Now draw the 1 signal
      ctx.beginPath();
      ctx.moveTo(x + 100, y);
      ctx.lineTo(x + 200, y);
      ctx.fillText("1", x + 150, y - 50);
      ctx.stroke();


    }

    // Draw a circle at the end of the line
    ctx.beginPath();
    ctx.arc(x + 200, y, 10, 0, 2 * Math.PI);
    ctx.stroke();

    // Write "Manchester Signal" at the bottom of the rectangles, make sure it is centered.
    ctx.fillText("Manchester Signal", bitStream.length * 100, 2650);
  }
  
  // Output the canvas to svg
  const buffer = canvas.toBuffer("image/png");

  // Return the svg
  res.status(200).json({
    image: buffer.toString("base64"),
    width: canvas.width,
    height: canvas.height,
  });
}
