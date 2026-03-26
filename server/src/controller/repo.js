import * as repoService from '../service/repo.js';

export const getLLMAnswer = async (req, res) => {
    const answer = await repoService.getLLMAnswer(req, res);
    res.json({ answer });
};

export const indexRepo = async (req, res) => {
    await repoService.indexRepo(req, res);
    res.json({ status: "Repository indexed successfully" });

};

export const deleteRepo = async (req, res) => {
    await repoService.deleteRepo(req, res);
    res.json({ status: "Repo deleted successfully" });
};