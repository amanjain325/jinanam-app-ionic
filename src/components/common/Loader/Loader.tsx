import { IonLoading } from "@ionic/react"

const Loader: React.FC<{
    show: boolean;
    message?: string;
}> = ({
    show,
    message = 'Loading...',
}) => {
        return (
            <IonLoading isOpen={show} message={message} />
        )
    }

export default Loader;