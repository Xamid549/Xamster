import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [coin, setCoin] = useState(0);
  const [power, setPower] = useState(6500);
  const [level, setLevel] = useState(1);
  const [perTapCoin, setPerTapCoin] = useState(1);
  const [clicks, setClicks] = useState([]); // <- animatsiya uchun

  function addCoin(e) {
    if (power - perTapCoin <= 0) return;

    // level oshirish
    if (coin === 20 || coin === 51 || coin === 99) {
      setLevel((prev) => prev + 1);
      setPerTapCoin((prev) => prev + 2);
    }

    setCoin((prev) => prev + perTapCoin);
    setPower((prev) => prev - perTapCoin);

    // bosilgan joy koordinatasi
    const rect = e.target.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const newClick = { id: Date.now(), x, y, value: `+${perTapCoin}` };
    setClicks((prev) => [...prev, newClick]);

    // 1s dan keyin o‘chirish
    setTimeout(() => {
      setClicks((prev) => prev.filter((c) => c.id !== newClick.id));
    }, 1000);
  }

  useEffect(() => {
    const interval = setInterval(() => {
      setPower((prevPower) => (prevPower < 6500 ? prevPower + 3 : 6500));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      <div className="phone">
        <h2 className="ham">Hamster Kombat</h2>
        <div className="uptade">
          <div className="click">
            <p className="ea">Earn per tap</p>
            <div className="imgt">
              <img src="./Group 9.png" alt="" />
              <p className="num">+{perTapCoin}</p>
            </div>
          </div>
          <div className="level">
            <p className="coin">Level</p>
            <p className="value">{level}</p>
          </div>
          <div className="hourc">
            <p className="pribil">Profit per hour</p>
            <div className="hourp">
              <img src="./Group 9.png" alt="" />
              <p className="a">+636</p>
            </div>
          </div>
        </div>
        <div className="allc">
          <img src="./Group 8.png" alt="" />
          <h1 className="allcoin">{coin}</h1>
        </div>

        {/* Click joyi */}
        <div className="imgdiv" onClick={addCoin}>
          <img src="./Group 24.png" alt="" className="dsa" />

          {/* animatsion +1 lar */}
          {clicks.map((c) => (
            <span
              key={c.id}
              className="floating-plus"
              style={{ left: c.x, top: c.y }}
            >
              {c.value}
            </span>
          ))}
        </div>

        <div className="ediv">
          <div className="text">
            <img src="./Vector.png" alt="" />
            <p className="ee">{power} / 6500</p>
          </div>
          <div className="bo">
            <p className="boo">Boost</p>
          </div>
        </div>
           <div className="ota">
          <div className="union">
            <img src="./Union.png" alt="" />
            <p className="ex">Exchange</p>
          </div>
          <div className="union">
            <img src="./Union.png" alt="" />
            <p className="ex">Exchange</p>
          </div>
          <div className="union">
            <img src="./Union.png" alt="" />
            <p className="ex">Exchange</p>
          </div>
          <div className="union">
            <img src="./Union.png" alt="" />
            <p className="ex">Exchange</p>
          </div>
          <div className="union">
            <img src="./Union.png" alt="" />
            <p className="ex">Exchange</p>
          </div>
        </div>
      </div>
      
    </div>
  );
}

export default App;
