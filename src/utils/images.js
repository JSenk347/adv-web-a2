/**
 * Cloudinary image URL helpers.
 * @owner Tai
 */

/**
 * Generates a Cloudinary image URL for a painting.
 * @param {number | string} imageFileName - The filename of the painting image. (6-digit number, pads leading zeros if necessary)
 * @param {string} size - The size of the image. (default w_200)
 * @param {boolean} square - Whether the image should be square.
 * @returns {string} The Cloudinary image URL.
 */
function paintingImg(imageFileName,  size="w_200", square=false) {
    const filename = String(imageFileName).padStart(6, '0');

    return `https://res.cloudinary.com/funwebdev/image/upload/${size}/art/paintings/${square ? 'square/' : ''}${filename}.jpg`;
}

/**
 * Generates a Cloudinary image URL for an artist.
 * @param {number | string} artistId - The ID of the artist.
 * @param {string} size - The size of the image. (default w_255)
 * @returns {string} The Cloudinary image URL.
 */
function artistImg(artistId, size="w_255") {
    return `https://res.cloudinary.com/funwebdev/image/upload/${size}/art/artists/${artistId}.jpg`;
}

/**
 * Starts downloading an image into the browser cache without rendering it.
 * @param {string} url - The image URL.
 */
function preloadImage(url) {
    new Image().src = url;
}

export { paintingImg, artistImg, preloadImage };