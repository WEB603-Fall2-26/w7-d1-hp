import React from 'react';
import { connect } from 'react-redux';

class FadeGrid extends React.Component {
  componentDidMount() {
    this.timer = setInterval(() => {
      const next = (this.props.activeIndex + 1) % 9;
      this.props.setA2(next);
    }, 600);
  }

  componentWillUnmount() {
    clearInterval(this.timer);
  }

  render() {
    const items = [];
    for (let i = 0; i < 9; i++) {
      const active = i === this.props.activeIndex;
      items.push(
        <div
          key={i}
          style={{
            width: 60,
            height: 60,
            margin: 6,
            background: active ? '#6cf' : '#ddd',
            transition: 'background 400ms, transform 400ms',
            transform: active ? 'scale(1.05)' : 'scale(1)'
          }}
        />
      );
    }

    return (
      <div>
        <h2>Animation 2 — Fading Grid</h2>
        <div style={{ width: 220 }}>{items}</div>
      </div>
    );
  }
}

const mapState = s => ({ activeIndex: s.a2.activeIndex });
const mapDispatch = d => ({ setA2: idx => d({ type: 'SET_A2', activeIndex: idx }) });

export default connect(mapState, mapDispatch)(FadeGrid);
