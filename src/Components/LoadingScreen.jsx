import { Skeleton } from '@heroui/react'

export default function LoadingScreen() {
    return <>

        <div className='bg-white max-w-2xl mx-auto rounded-md shadow-md h-auto space-y-4 py-3 px-3 mt-4'>

            <div className=" w-full flex items-center gap-3">
                <div>
                    <Skeleton className="flex rounded-full w-12 h-12" />
                </div>
                <div className="w-full flex flex-col gap-2">
                    <Skeleton className="h-3 w-2/6 rounded-lg" />
                    <Skeleton className="h-3 w-1/6 rounded-lg" />
                </div>
            </div>
            <div className="w-full flex flex-col gap-2">
                <Skeleton className="h-3 w-4/6 rounded-lg" />
                <Skeleton className="h-3 w-3/6 rounded-lg" />
            </div>
                <Skeleton className="h-40 w-full rounded-lg" />
        </div>

    </>


}
