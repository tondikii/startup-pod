module.exports = () => {
  let selection = 0
  return {
    active: null, meaning: null, playing: true,
    async select(id, read) {
      const current = ++selection
      this.active = id
      this.meaning = null
      let value
      try { value = await read(id) }
      catch { value = await read(id) }
      if (current === selection) this.meaning = value
    }
  }
}
