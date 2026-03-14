type Action =
  | { type: "TOGGLE"; payload: string }

export const favoritesReducer = (
  state: string[],
  action: Action
): string[] => {

  switch (action.type) {

    case "TOGGLE":
      if (state.includes(action.payload)) {
        return state.filter(id => id !== action.payload)
      }
      return [...state, action.payload]
    default:
      return state
  }
}