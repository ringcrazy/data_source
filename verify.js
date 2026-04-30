const verify = {
  isNumber (val) {
    return /^\d(\.\d*)?$/.test(val)
  },
  isObject (obj) {
    return typeof obj === 'object'
  },

  isInt (val) {
    return /^\d+$/.test(val)
  },

  isFunction (obj) {
    return typeof obj === 'function'
  },

  isArray (obj) {
    return Object.prototype.toString.apply(obj) === '[object Array]'
  },

  isEmpty (obj) {
    const keys = Object.keys(obj)
    if (keys.length === 0) {
      return true
    }
    return false
  }
}

export default verify
