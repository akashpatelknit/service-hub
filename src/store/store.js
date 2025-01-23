import { create } from 'zustand'
import { devtools } from 'zustand/middleware'
import { createBearSlice } from './createBearSlice'
import { createFishSlice } from './createFishSlice'

const useStore = create(
    devtools((...a) => ({
        ...createBearSlice(...a),
        ...createFishSlice(...a)
    }))
)

export default useStore
