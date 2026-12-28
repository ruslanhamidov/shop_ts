class Email {
  readonly value: string

  constructor(mailAddress: string) {
      if (!mailAddress.includes('@')) {
        throw new Error("email address is invalid")
      }
      this.value = mailAddress.toLowerCase()
  }

  equals(email: Email): boolean {
    return this.value  === email.value
  }
}

export default Email
