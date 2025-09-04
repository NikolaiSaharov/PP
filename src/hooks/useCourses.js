import { useState, useEffect } from 'react';

const initialCourses = [
  {
    id: '1', 
    title: 'Математика',
    teacher: 'Петров А.И.',
    color: 'blue',
    image: '/api/placeholder/300/200'
  },
  {
    id: '2', 
    title: 'История',
    teacher: 'Волков Д.Н.',
    color: 'orange',
    image: '/api/placeholder/300/200'
  },
  {
    id: '3', 
    title: 'Физика',
    teacher: 'Сидорова М.В.',
    color: 'green',
    image: '/api/placeholder/300/200'
  },
  {
    id: '4', 
    title: 'Литература',
    teacher: 'Морозова О.С.',
    color: 'pink',
    image: '/api/placeholder/300/200'
  },
  {
    id: '5', 
    title: 'Биология',
    teacher: 'Николаева Е.А.',
    color: 'red',
    image: '/api/placeholder/300/200'
  },
  {
    id: '6', 
    title: 'Химия',
    teacher: 'Иванов С.П.',
    color: 'purple',
    image: '/api/placeholder/300/200'
  }
];

export const courseColors = [
  { id: 'blue', name: 'Синий', class: 'from-blue-500 to-blue-700' },
  { id: 'green', name: 'Зеленый', class: 'from-green-500 to-green-700' },
  { id: 'purple', name: 'Фиолетовый', class: 'from-purple-500 to-purple-700' },
  { id: 'red', name: 'Красный', class: 'from-red-500 to-red-700' },
  { id: 'orange', name: 'Оранжевый', class: 'from-orange-500 to-orange-700' },
  { id: 'pink', name: 'Розовый', class: 'from-pink-500 to-pink-700' },
  { id: 'indigo', name: 'Индиго', class: 'from-indigo-500 to-indigo-700' },
  { id: 'teal', name: 'Бирюзовый', class: 'from-teal-500 to-teal-700' },
  { id: 'cyan', name: 'Голубой', class: 'from-cyan-500 to-cyan-700' },
  { id: 'yellow', name: 'Желтый', class: 'from-yellow-500 to-yellow-700' }
];

export const useCourses = () => {
  const [courses, setCourses] = useState(() => {
    const saved = localStorage.getItem('classroom-courses');
    return saved ? JSON.parse(saved) : initialCourses;
  });

  useEffect(() => {
    localStorage.setItem('classroom-courses', JSON.stringify(courses));
  }, [courses]);

  const addCourse = (courseData) => {
    const newCourse = {
      id: `course-${Date.now()}`,
      title: courseData.title,
      teacher: courseData.teacher,
      color: courseData.color,
      image: '/api/placeholder/300/200',
      createdAt: new Date().toISOString()
    };
    setCourses(prev => [...prev, newCourse]);
    return newCourse;
  };

  const getCourse = (courseId) => {
    return courses.find(course => course.id === courseId);
  };

  const updateCourse = (courseId, updates) => {
    setCourses(prev => prev.map(course => 
      course.id === courseId 
        ? { ...course, ...updates, updatedAt: new Date().toISOString() }
        : course
    ));
  };

  const deleteCourse = (courseId) => {
    setCourses(prev => prev.filter(course => course.id !== courseId));
    const updatedCourses = courses.filter(course => course.id !== courseId);
    localStorage.setItem('classroom-courses', JSON.stringify(updatedCourses));
  };

  const getColorClass = (colorId) => {
    const color = courseColors.find(c => c.id === colorId);
    return color ? color.class : 'from-blue-500 to-blue-700';
  };

  return {
    courses,
    addCourse,
    getCourse,
    updateCourse,
    deleteCourse,
    getColorClass
  };
};
