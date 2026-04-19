function sendResponse(res, data, message = 'Success', status = 200) {
  return res.status(status).json({ success: true, message, data });
}

module.exports = { sendResponse };
