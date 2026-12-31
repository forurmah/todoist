import { Todo, Project} from "./todo.js";
 export class App{
    constructor(){
        this.projects=[new Project({name:"Inbox"})];
    }
    addProject(name){
        const project=new Project ({name});
        this.projects.push(project);
        return project;
    }
    findProject(id){
        return this.projects.find((project)=>project.id===id);
    }
    deleteProject(id){
        if (this.projects.length===1 && this.findProject(id)){
            throw new Error ("You can't delete the last project");
        }
        this.projects=this.projects.filter((project)=>project.id !==id);
    }
    addTodo(projectId,data){
        const project=this.#getProject(projectId);
        const todo=new Todo(data);
        project.addTodo(todo);
        return todo;
    }
    editTodo(projectId,todoId,changes){
        const todo=this.#getProject(projectId).findTodo(todoId);
        if(!todo){
            throw new Error("Todo not found");
        }
        todo.edit(changes);
    }
    deleteTodo(projectId,todoId){
        this.#getProject(projectId).deleteTodo(todoId);
    }
    #getProject(id){
        const project=this.findProject(id);
        if(!project){
            throw new Error("Project not found");
        }
        return project;
    }
 }