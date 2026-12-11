export const ADD = 'ADD';

export interface AddAction {
  type: typeof ADD;
}

export const add = (): AddAction => {
  return  {
    type: ADD
  }
}