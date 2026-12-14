import React from 'react';
import { connect } from 'react-redux';

class Equalizer extends React.Component {
  componentDidMount() {
    this.timer = setInterval(() => {
      const bars = this.props.bars.map(v => {
        const delta = Math.round((Math.random() - 0.5) * 30);
        let nv = v + delta;
        if (nv < 10) nv = 10;
        if (nv > 120) nv = 120;
        return nv;
      });
      this.props.setA3(bars);
    }, 200);
  }

  componentWillUnmount() {
    clearInterval(this.timer);
  }

  render() {
    const bars = this.props.bars;
    return (
      <div>
        <h2>Animation 3 — Equalizer Bars</h2>
        <div style={{ display: 'flex', alignItems: 'flex-end', height: 140 }}>
          {bars.map((b, i) => (
            <div
              key={i}
              style={{
                width: 18,
                height: b,
                margin: 6,
                background: '#4caf50',
                transition: 'height 150ms'
              }}
            />
          ))}
        </div>
      </div>
    );
  }
}

const mapState = s => ({ bars: s.a3.bars });
const mapDispatch = d => ({ setA3: bars => d({ type: 'SET_A3', bars }) });

export default connect(mapState, mapDispatch)(Equalizer);
