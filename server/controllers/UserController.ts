import { Request, Response } from "express";
import Thumbnail from "../models/Thumbnail.js";

//controllers to get all user thumbnails
export const getUsersThumbnails = async (req: Request, res: Response) => {
try {
    const {userId} = req.session;

    const thumbnail = await Thumbnail.find({userId}).sort({createdAt : -1})

    res.json({thumbnail})

} catch(error: any) {
        console.error(error);
        return res.status(500).json({ message: error.message });
    }
}

//controllers to get single thumbnail os a user
export const getThumbnailbyId = async (req: Request, res: Response) => {
    try {
        const {userId} = req.session;

        const {id} = req.params;

        const thumbnail = await Thumbnail.findOne({userId, _id: id});
        res.json({thumbnail})

    } catch (error: any) {
        console.error(error);
        return res.status(500).json({ message: error.message });
    }
}