import { Dropdown, DropdownItem, DropdownMenu, DropdownTrigger } from '@heroui/react'

export default function DropDownComponent({onOpen , setIsUpdating}) {
    return (

        <Dropdown>
            <DropdownTrigger>
                <svg className="cursor-pointer  outline-0" xmlns="http://www.w3.org/2000/svg" width={27} height={27} viewBox="0 0 24 24" fill="none" stroke="#b0b0b0" strokeWidth={2} strokeLinecap="" strokeLinejoin="round">
                    <circle cx={12} cy={12} r={1} />
                    <circle cx={19} cy={12} r={1} />
                    <circle cx={5} cy={12} r={1} />
                </svg>
            </DropdownTrigger>
            <DropdownMenu aria-label="Static Actions">
                <DropdownItem onClick={()=> setIsUpdating(true) } color='warning' key="edit">Edit file</DropdownItem>
                <DropdownItem key="delete" onClick={onOpen} className="text-danger" color="danger">
                    Delete file
                </DropdownItem>
            </DropdownMenu>
        </Dropdown>

    )
}
