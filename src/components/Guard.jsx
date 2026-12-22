import { Component } from 'react'
import { reportError } from '../lib/errlog.js'

/* A page that falls over no longer takes the hub with it (Alex, 22 Dec 2026): it says so with a Reload, the menu stays,
   and the error is written down (lib/errlog.js). One stands round the pages, one round the whole app. Another page
   (at) starts afresh. */
export default class Guard extends Component {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  componentDidCatch(err, info) { reportError(err, info?.componentStack || '') }
  componentDidUpdate(before) { if (this.state.failed && before.at !== this.props.at) this.setState({ failed: false }) }
  render() {
    if (!this.state.failed) return this.props.children
    return (
      <div className={`page-fail ${this.props.whole ? 'whole' : ''}`} role="alert">
        <strong>Something went wrong here</strong>
        <span>Your work is safe. Reload and carry on.</span>
        <button type="button" className="btn btn-primary" onClick={() => window.location.reload()}>Reload</button>
      </div>
    )
  }
}
