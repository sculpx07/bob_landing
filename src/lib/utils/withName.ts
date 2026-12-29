/** "Book {name}", "Cosmos" -> "Book Cosmos" */
export const withName = (text: string, name: string) => text.split('{name}').join(name)
