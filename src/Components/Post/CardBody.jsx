
export default function CardBody({ caption, image }) {
  return <>

    {caption && <p>{caption}</p>}
    {image && <img src={image} className='w-full rounded-md h-75 object-cover mt-1' alt="" />}
  </>
}
