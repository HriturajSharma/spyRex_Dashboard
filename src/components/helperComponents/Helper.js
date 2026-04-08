import toast from 'react-hot-toast';

export const successNotify = (message) => {
    console.log(message,',===')
    return toast.success(message, {
        position: 'top-center',
        // id: message + '__unique'
      });

}



