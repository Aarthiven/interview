const Question = require('../models/Question');

const createQuestion = async (req, res) => {
  try {
    const { title, description, category, difficulty, expectedAnswer, tags } = req.body;

    if (!title || !description || !category || !difficulty) {
      return res.status(400).json({ message: 'Please provide all required fields' });
    }

    const question = await Question.create({
      title,
      description,
      category,
      difficulty,
      expectedAnswer,
      tags,
      owner: req.user._id
    });

    res.status(201).json({
      success: true,
      question
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const getQuestions = async (req, res) => {
  try {
    const questions = await Question.find({ owner: req.user._id }).sort({ createdAt: -1 });
    
    res.json({
      success: true,
      count: questions.length,
      questions
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const getQuestion = async (req, res) => {
  try {
    const question = await Question.findOne({ 
      _id: req.params.id, 
      owner: req.user._id 
    });

    if (!question) {
      return res.status(404).json({ message: 'Question not found' });
    }

    res.json({
      success: true,
      question
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const updateQuestion = async (req, res) => {
  try {
    const question = await Question.findOneAndUpdate(
      { _id: req.params.id, owner: req.user._id },
      req.body,
      { new: true, runValidators: true }
    );

    if (!question) {
      return res.status(404).json({ message: 'Question not found' });
    }

    res.json({
      success: true,
      question
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const deleteQuestion = async (req, res) => {
  try {
    const question = await Question.findOneAndDelete({ 
      _id: req.params.id, 
      owner: req.user._id 
    });

    if (!question) {
      return res.status(404).json({ message: 'Question not found' });
    }

    res.json({
      success: true,
      message: 'Question deleted successfully'
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = {
  createQuestion,
  getQuestions,
  getQuestion,
  updateQuestion,
  deleteQuestion
};