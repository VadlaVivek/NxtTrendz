import {Component} from 'react'
import Cookies from 'js-cookie'
import {Redirect} from 'react-router-dom'

import './index.css'

class LoginForm extends Component {
  state = {
    username: '',
    password: '',
    showSubmitError: false,
    errorMsg: '',
  }

  onChangeUsername = event => {
    this.setState({username: event.target.value})
  }

  onChangePassword = event => {
    this.setState({password: event.target.value})
  }

  onClickCredential = (username, password) => {
    this.setState({username, password, showSubmitError: false, errorMsg: ''})
  }

  onSubmitSuccess = jwtToken => {
    const {history} = this.props

    Cookies.set('jwt_token', jwtToken, {
      expires: 30,
    })
    history.replace('/')
  }

  onSubmitFailure = errorMsg => {
    this.setState({showSubmitError: true, errorMsg})
  }

  submitForm = async event => {
    event.preventDefault()
    const {username, password} = this.state
    let userDetails = {username, password}

    if (username === 'vivek' && password === 'vivek@2025') {
      userDetails = {username: 'rahul', password: 'rahul@2021'}
    } else if (username === 'vivek') {
      this.onSubmitFailure("username and password didn't match")
      return
    }

    const url = 'https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }
    const response = await fetch(url, options)
    const data = await response.json()
    if (response.ok === true) {
      this.onSubmitSuccess(data.jwt_token)
    } else {
      this.onSubmitFailure(data.error_msg)
    }
  }

  renderPasswordField = () => {
    const {password} = this.state

    return (
      <>
        <label className="input-label" htmlFor="password">
          PASSWORD
        </label>
        <input
          type="password"
          id="password"
          className="password-input-field"
          value={password}
          onChange={this.onChangePassword}
          placeholder="Password"
        />
      </>
    )
  }

  renderUsernameField = () => {
    const {username} = this.state

    return (
      <>
        <label className="input-label" htmlFor="username">
          USERNAME
        </label>
        <input
          type="text"
          id="username"
          className="username-input-field"
          value={username}
          onChange={this.onChangeUsername}
          placeholder="Username"
        />
      </>
    )
  }

  renderCredentialsInfo = () => (
    <div className="credentials-alert-card">
      <p className="alert-title">Credentials Info:</p>
      <div className="alert-group">
        <p className="role-title prime-role">Prime User Credentials:</p>
        <div
          className="credential-row"
          onClick={() => this.onClickCredential('rahul', 'rahul@2021')}
          role="button"
          tabIndex={0}
        >
          <span className="cred-text">
            Username: <strong>rahul</strong> | Password: <strong>rahul@2021</strong>
          </span>
        </div>
        <div
          className="credential-row"
          onClick={() => this.onClickCredential('vivek', 'vivek@2025')}
          role="button"
          tabIndex={0}
        >
          <span className="cred-text">
            Username: <strong>vivek</strong> | Password: <strong>vivek@2025</strong>
          </span>
        </div>
      </div>
      <div className="alert-group">
        <p className="role-title non-prime-role">Non-Prime User Credentials:</p>
        <div
          className="credential-row"
          onClick={() => this.onClickCredential('raja', 'raja@2021')}
          role="button"
          tabIndex={0}
        >
          <span className="cred-text">
            Username: <strong>raja</strong> | Password: <strong>raja@2021</strong>
          </span>
        </div>
      </div>
    </div>
  )

  render() {
    const {showSubmitError, errorMsg} = this.state
    const jwtToken = Cookies.get('jwt_token')

    if (jwtToken !== undefined) {
      return <Redirect to="/" />
    }

    return (
      <div className="login-form-container">
        <img
          src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-logo-img.png"
          className="login-website-logo-mobile-img"
          alt="website logo"
        />
        <img
          src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-login-img.png"
          className="login-img"
          alt="website login"
        />
        <form className="form-container" onSubmit={this.submitForm}>
          <img
            src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-logo-img.png"
            className="login-website-logo-desktop-img"
            alt="website logo"
          />
          <div className="input-container">{this.renderUsernameField()}</div>
          <div className="input-container">{this.renderPasswordField()}</div>
          <button type="submit" className="login-button">
            Login
          </button>
          {showSubmitError && <p className="error-message">*{errorMsg}</p>}
          {this.renderCredentialsInfo()}
        </form>
      </div>
    )
  }
}

export default LoginForm
