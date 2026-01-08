import React, { useState } from 'react';

const Card = () => {
  const [img, setImg] = useState("");
  const [loading, setLoading] = useState(false);   
  const [qrdata, setQrdata] = useState("");
  const [qrsize, setQrsize] = useState("");

  async function generate() {
    setLoading(true);
    try {
      const url = `https://api.qrserver.com/v1/create-qr-code/?size=${qrsize}x${qrsize}&data=${encodeURIComponent(qrdata)}`;
      setImg(url);
    } catch (e) {
      console.error('Error Message is', e);
    } finally {
      setLoading(false);   
    }
  }

  function download() {
    if (!img) {
      alert("Please generate QR code first!");
      return;
    }

    fetch(img)
      .then((response) => response.blob())
      .then((blob) => {
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = "qrimage.png";
        document.body.appendChild(link);   
        link.click();
        document.body.removeChild(link);
      });
  }

  return (
    <div className='app-container'>
      <h1>QR Code Generator</h1>

      {img && <img src={img}  alt="QR Code" />}
      {loading && <span>Please Wait While Loading.....</span>}

      <div>
        <label htmlFor="datainput" className='label'>
          Data For Qrcode
        </label>
        <input
          type="text"
          value={qrdata}
          id="datainput"      
          placeholder='Enter your data for qrcode'
          onChange={(e) => setQrdata(e.target.value)}
        />

        <label htmlFor="size-input" className='label'>
          Image size (e.g., 150)
        </label>
        <input
          type="text"
          value={qrsize}
          id="size-input"
          placeholder='Enter your image size'
          onChange={(e) => setQrsize(e.target.value)}
        />

        <button className='generate' disabled={loading} onClick={generate}>
          Generate Your QR Code
        </button>

        <button className='down' onClick={download}>
          Download Your QR Code
        </button>
      </div>

      <p>Designed by Yuvaraj</p>
    </div>
  );
};

export default Card;
