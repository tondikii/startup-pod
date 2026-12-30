const books = [
  {id:1,title:"The Secret Garden",author:"Frances Hodgson Burnett",note:"Mary discovers a locked garden on the Yorkshire moors. Who has been tending the roses?"},
  {id:2,title:"La bibliothèque des jardins oubliés et des histoires que personne ne raconte",author:"Camille Martin",note:"A librarian follows a trail of pressed flowers across the city."},
  {id:3,title:"A Field Guide to Winter Gardens"}
]
function fixture(mode, query, id) {
  if (mode !== "Ready") return {state:mode}
  if (id) {
    const book = books.find(item => item.id === id)
    return book ? {state:"Ready",book} : {state:"Missing"}
  }
  const items = books.filter(item => item.title.toLowerCase().includes(query.trim().toLowerCase()))
  return items.length ? {state:"Ready",items} : {state:"Empty"}
}
