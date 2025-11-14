/* eslint-disable max-classes-per-file */
class Payment {
  status = 'pending'
  constructor(amount, recipient) {
    this.amount = amount
    this.recipient = recipient
  }
  process() {
    this.status = `completed`
    return `Payment of ${this.amount} to ${this.recipient} completed`
  }
  getDetails() {
    return `$${this.amount} to ${this.recipient} - Status: ${this.status}`
  }

}

class CreditCardPayment extends Payment {
  constructor(amount, recipient, cardNumber) {
    super(amount, recipient)
    this.cardNumber = cardNumber
  }
  #coveredNumbers() {
    const lastFour = this.cardNumber.slice(-4)
    return `****${lastFour}`
  }
  process() {
    const processMessage = super.process()
    return `${processMessage} via Credit Card ${this.#coveredNumbers()}`

  }
  getDetails() {
    const detailsMessage = super.getDetails()
    return `${detailsMessage} (Card: ${this.#coveredNumbers()})`
  }

}

class PayPalPayment extends Payment {
  constructor(amount, recipient, email) {
    super(amount, recipient)
    this.email = email

  }
  process() {
    const processMessageTwo = super.process()
    return `${processMessageTwo} via PayPal (${this.email})`
  }
  getDetails() {
    const detailsMessageTwo = super.getDetails()
    return `${detailsMessageTwo} (PayPal: ${this.email})`
  }

}

const processPayments = (payments) => {
  let totalAmount = 0
  payments.forEach((payment) => {
    console.log(payment.getDetails())
    console.log(payment.process())
    totalAmount += payment.amount
  })
  return totalAmount
};

module.exports = {
  Payment,
  CreditCardPayment,
  PayPalPayment,
  processPayments,
};
