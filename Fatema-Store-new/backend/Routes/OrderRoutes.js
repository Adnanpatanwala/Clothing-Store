const express = require('express');
const router = express.Router();
const {authenticate,authorized} = require('../middleware/authentication');
const {createOrder,validate,getOrder,deleteOrder,getSingleOrder} = require('../Controller/OrderController');
 

router.route('/').post(createOrder).get(getOrder).delete(deleteOrder);
router.route("/singleorder").post(getSingleOrder);
 
router.route("/validate").post(validate);
 

module.exports = router;

  