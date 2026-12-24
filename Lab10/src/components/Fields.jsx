import React from "react";

export function Field({ label, id, name, value, onChange, type = "text", required = true, placeholder, ...rest }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}{required && <span className="required"> *</span>}</label>
      <input id={id} name={name} type={type} value={value} onChange={onChange}
        required={required} placeholder={placeholder} {...rest} />
    </div>
  );
}

export function TextArea({ id, name, label, value, onChange, required = false, ...rest }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}{required && <span className="required"> *</span>}</label>
      <textarea id={id} name={name} value={value} onChange={onChange} required={required} rows="4" {...rest} />
    </div>
  );
}

export function Message({ error, success }) {
  return error ? <p className="message error" role="alert">{error}</p> :
    success ? <p className="message success" role="status">{success}</p> : null;
}
