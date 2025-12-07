import "./AuthorizationForm.css"
export function AuthorizationForm() {
  return (
    <div className="authorization">
      <form className="authorization_form">
        
        <div className="login">
          <label htmlFor="login">Введите логин:</label>
          <input type="text" id="login" />
        </div>

        <div className="login">
          <label htmlFor="password">Введите пароль:</label>
          <input type="text" id="password" />
        </div>
      </form>

      <div className="authorization_to-registration">зарегистрироваться</div>
    </div>
  )
}
