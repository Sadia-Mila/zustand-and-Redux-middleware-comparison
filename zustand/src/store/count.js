import { create } from 'zustand'

const useCount = create((set) => ({
  count: 0,
  increment: () => set((state) => ({ count: state.count + 1 })),
  decrement: () => set((state) =>{
    if (state.count>0) {
        return {count: state.count -1}
        
    } else {
        return {count:0 }
    }
  }),  
  reset: (count) => set({ count: 0 }),
}))

export default useCount
