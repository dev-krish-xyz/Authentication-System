import jwt from "jsonwebtoken";
// source code pro
// cascadia code

export const isLoggedIn = async (req, res, next) => {
    try{
        console.log(req.cookies);
        let token = req.cookies?.token   // optional chaining
        console.log("token found", token ? "yes" : "no");

        if(!token) {
            console.log('no token');
            return res.status(400).json({
                success : false,
                message: "authentication failed"
            })
        }

       const decoded = jwt.verify(token, process.env.SECRET_KEY);
       console.log("decoded data: ", decoded); // object
       req.user = decoded;  // getting the user from the token

       next();

    }

    catch(error) {
        console.log("auth middleware failure");
        return res.status(500).json({
            success: false,
            message: "internal server error"
        })
    };


};

console.log({__filename, __dirname});

// example
function execute (exportt, require, module, __filename, __dirname) {
  // source code
}

function require (id) {
   // if id starts with dot then search code in users directory
   // khud ke internal module main dhundo
}