import { Button, Modal, ModalBody, ModalContent, ModalFooter, ModalHeader } from '@heroui/react'

export default function ModalCard({ isOpen, onOpenChange, title, handleDelete , loading}) {
    return <>


        <Modal isOpen={isOpen} onOpenChange={onOpenChange}>

            <ModalContent>
                {(onClose) => (
                    <>
                        <ModalHeader className="flex flex-col gap-1">Delete {title}</ModalHeader>
                        <ModalBody>
                            <p className='text-center'>
                                Are you Sure ? You won't be able to revert this
                            </p>
                        </ModalBody>
                        <ModalFooter>
                            <Button color="default" variant="light" onPress={onClose}>
                                Close
                            </Button>
                            <Button isLoading={loading} color="danger" onPress={() => handleDelete(onClose)}>
                                Delete
                            </Button>
                        </ModalFooter>
                    </>
                )}
            </ModalContent>
        </Modal>

    </>
}
