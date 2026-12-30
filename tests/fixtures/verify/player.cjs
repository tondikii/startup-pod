module.exports = () => ({
  active: null, meaning: null, playing: true,
  async select(id, read) {
    this.active = id
    this.meaning = null
    let value
    try { value = await read(id) }
    catch { value = await read(id) }
    this.meaning = value
  }
})
