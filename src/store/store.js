import { create } from 'zustand'
import { devtools } from 'zustand/middleware'
import { createBearSlice } from './createBearSlice'
import { createFishSlice } from './createFishSlice'
import { dashboardSlice } from './dashboardSlice'

const useStore = create(
    devtools((...a) => ({
        ...createBearSlice(...a),
        ...createFishSlice(...a),
        ...dashboardSlice(...a)
    }))
)

export default useStore
