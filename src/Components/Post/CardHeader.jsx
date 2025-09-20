
import userImage from '../../assets/photo-placeholder-profile .jpg'

export default function CardHeader({ photo, postDate, name, title, post, comment }) {


    return <>

        <div className="flex">
            <img onError={(e) => e.target.src = userImage} className=" rounded-full w-10 h-10 mr-3" src={photo} alt={name} />
            <div>
                <h3 className="text-md font-semibold ">{name}</h3>
                <p className="text-xs text-gray-500"> {postDate.split('.', 1)[0].split('T').join(' ')}    </p>
            </div>
        </div>
        
    </>
}
