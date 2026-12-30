const get = id => document.getElementById(id)
const scenario = get("scenario"), query = get("query")
let selected
function add(parent, tag, text, action) {
  const el = document.createElement(tag)
  el.textContent = text
  if (action) el.onclick = action
  parent.append(el)
  return el
}
function render() {
  get("browse").hidden = !!selected
  document.querySelector("article").hidden = !selected
  const view = get(selected ? "detail" : "results")
  view.replaceChildren()
  const {state,items,book} = fixture(scenario.value, query.value, selected)
  const messages = {
    Loading:"Loading…",
    Empty:selected ? "No details available." : "No titles found.",
    Retryable:"Temporarily unavailable.",
    Missing:selected ? "This title is no longer available." : "List unavailable."
  }
  if (state !== "Ready") {
    add(view,"p",messages[state]).setAttribute("role","status")
    if (state === "Retryable") add(view,"button","Retry",() => {
      scenario.value = "Ready"
      render()
      get(selected ? "back" : "query").focus()
    })
  } else if (selected) {
    add(view,"h1",book.title)
    add(view,"small",book.author || "Author unknown")
    add(view,"p",book.note || "No description available.")
  } else for (const item of items) {
    const button = add(view,"button",item.title,() => {
      selected = item.id
      render()
      get("back").focus()
    })
    button.className = "book"
    button.id = "title-" + item.id
    add(button,"small",item.author || "Author unknown")
  }
}
get("back").onclick = () => {
  const previous = selected
  selected = undefined
  scenario.value = "Ready"
  render()
  ;(get("title-" + previous) || query).focus()
}
query.oninput = scenario.onchange = render
render()
