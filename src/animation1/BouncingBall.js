import React from 'react';
import { connect } from 'react-redux';

class BouncingBall extends React.Component {
  constructor(props) {
    super(props);
    this.raf = null;
    this.vx = 2.5;
    this.vy = 3.2;
    this.width = 480;
    this.height = 240;
  }

  componentDidMount() {
    this.loop();
  }

  componentWillUnmount() {
    cancelAnimationFrame(this.raf);
  }

  loop = () => {
    const { x, y } = this.props;
    let nx = x + this.vx;
    let ny = y + this.vy;
    if (nx < 10 || nx > this.width - 10) this.vx = -this.vx;
    if (ny < 10 || ny > this.height - 10) this.vy = -this.vy;
    nx = x + this.vx;
    ny = y + this.vy;
    this.props.setA1(nx, ny);
    this.raf = requestAnimationFrame(this.loop);
  };

  render() {
    const { x, y } = this.props;
    const style = {
      width: this.width,
      height: this.height,
      border: '1px solid #ccc',
      position: 'relative',
      overflow: 'hidden'
    };
    const ball = {
      width: 20,
      height: 20,
      borderRadius: '50%',
      background: '#f66',
      position: 'absolute',
      transform: `translate(${x}px, ${y}px)`
    };
    return (
      <div>
        <h2>Animation 1 — Bouncing Ball (Redux-driven)</h2>
        <div style={style}>
          <div style={ball} />
        </div>
      </div>
    );
  }
}

const mapState = state => ({ x: state.a1.x, y: state.a1.y });
const mapDispatch = dispatch => ({
  setA1: (x, y) => dispatch({ type: 'SET_A1', x, y })
});

export default connect(mapState, mapDispatch)(BouncingBall);
