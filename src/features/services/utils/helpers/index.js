export const formatAddress = (address) => {
    let formattedAddress = ''

    if (address?.street) {
        formattedAddress += `${address?.street}, `
    }
    if (address?.city) {
        formattedAddress += `${address?.city}, `
    }
    if (address?.state) {
        formattedAddress += `${address?.state} `
    }
    if (address?.pincode) {
        formattedAddress += `${address?.pincode}`
    }

    // If country exists, add it
    if (address?.country) {
        formattedAddress += `, ${address?.country}`
    }

    return formattedAddress.trim() // Trim any leading/trailing spaces
}
