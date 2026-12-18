export default class Task{
    constructor(
        id, name, category, date_created, status
    ){
        this.id = id;
        this.name = name;
        this.category = category;
        this.date_created = date_created;
        this.status = status;
    }
}