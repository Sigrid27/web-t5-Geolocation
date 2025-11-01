


// // 提前获取显示结果的段落元素（避免重复查询 DOM）
// const geolocationElement = document.getElementById('geolocation');

// /**
//  * 启动定位流程：检查浏览器支持性
//  */
// function getGeolocation() {
//     // 检查浏览器是否支持 Geolocation API
//     if (navigator.geolocation) {
//         // 支持：调用 getCurrentPosition()，成功后执行 showGeolocation 回调
//         navigator.geolocation.getCurrentPosition(
//             showGeolocation, // 成功回调：获取位置后执行
//             showError // 失败回调：定位失败时执行（补充文档缺失的错误处理）
//         );
//         // 临时提示：正在获取位置
//         geolocationElement.innerHTML = "Getting your location...";
//     } else {
//         // 不支持：显示错误信息
//         geolocationElement.innerHTML = "Geolocation is not supported by this browser.";
//     }
// }

// /**
//  * 成功回调：显示经纬度
//  * @param {Position} position - 包含位置数据的对象
//  */
// function showGeolocation(position) {
//     // 从 position 对象中提取经纬度（保留6位小数，更精确）
//     const latitude = position.coords.latitude.toFixed(6);
//     const longitude = position.coords.longitude.toFixed(6);
//     // 更新页面内容（用 <br> 换行）
//     geolocationElement.innerHTML = `
//         Latitude: ${latitude} <br>
//         Longitude: ${longitude}
//     `;
// }

// /**
//  * 补充：失败回调（处理定位被拒绝、超时等情况）
//  * @param {PositionError} error - 包含错误信息的对象
//  */
// function showError(error) {
//     switch(error.code) {
//         case error.PERMISSION_DENIED:
//             geolocationElement.innerHTML = "Error: You denied the request for geolocation.";
//             break;
//         case error.POSITION_UNAVAILABLE:
//             geolocationElement.innerHTML = "Error: Location information is unavailable.";
//             break;
//         case error.TIMEOUT:
//             geolocationElement.innerHTML = "Error: The request to get location timed out.";
//             break;
//         case error.UNKNOWN_ERROR:
//             geolocationElement.innerHTML = "Error: An unknown error occurred.";
//             break;
//     }
// }








// Get the paragraph element for displaying results in advance (avoid repeated DOM queries)
const geolocationElement = document.getElementById('geolocation');

/**
 * Start location retrieval process: Check browser support
 */
function getGeolocation() {
    // Check if the browser supports Geolocation API
    if (navigator.geolocation) {
        // Supported: Call getCurrentPosition(), execute showGeolocation callback on success
        navigator.geolocation.getCurrentPosition(
            showGeolocation, // Success callback: Execute after location is retrieved
            showError // Error callback: Execute if location retrieval fails (supplement error handling missing in the document)
        );
        // Temporary prompt: Retrieving location
        geolocationElement.innerHTML = "Getting your location...";
    } else {
        // Not supported: Display error message
        geolocationElement.innerHTML = "Geolocation is not supported by this browser.";
    }
}

/**
 * Success callback: Display latitude and longitude
 * @param {Position} position - Object containing location data
 */
function showGeolocation(position) {
    // Extract latitude and longitude from the position object (keep 6 decimal places for precision)
    const latitude = position.coords.latitude.toFixed(6);
    const longitude = position.coords.longitude.toFixed(6);
    // Update page content (use <br> for line break)
    geolocationElement.innerHTML = `
        Latitude: ${latitude} <br>
        Longitude: ${longitude}
    `;
}

/**
 * Supplement: Error callback (handle cases like location denial, timeout, etc.)
 * @param {PositionError} error - Object containing error information
 */
function showError(error) {
    switch(error.code) {
        case error.PERMISSION_DENIED:
            geolocationElement.innerHTML = "Error: You denied the request for geolocation.";
            break;
        case error.POSITION_UNAVAILABLE:
            geolocationElement.innerHTML = "Error: Location information is unavailable.";
            break;
        case error.TIMEOUT:
            geolocationElement.innerHTML = "Error: The request to get location timed out.";
            break;
        case error.UNKNOWN_ERROR:
            geolocationElement.innerHTML = "Error: An unknown error occurred.";
            break;
    }
}







