import {BaseApi} from '../../shared/infrastructure/base-api.js'
import {BaseEndpoint} from '../../shared/infrastructure/base-endpoint.js'
const categoriesEndpoint = import.meta.env.VITE_CATEGORIES_ENDPOINT_PATH;
const tutorialsEndpoint = import.meta.env.VITE_TUTORIALS_ENDPOINT_PATH;


export class PublishingApi extends BaseApi {
    #categoriesEndpoint;
    #tutorialsEndpoint;
    constructor(    ) {
        super();
        this.#categoriesEndpoint = new BaseEndpoint(this, categoriesEndpoint);
        this.#tutorialsEndpoint = new BaseEndpoint(this, tutorialsEndpoint);
    }
    getCategories(){
        return this.#categoriesEndpoint.getAll();
    }
    getTutorials(){
        return this.#tutorialsEndpoint.getAll();
    }
    getCategoryById(id){
        return this.#categoriesEndpoint.getById(id);
    }
    getTutorialById(id){
        return this.#tutorialsEndpoint.getById(id);
    }

    createCategory(resource){
        return this.#categoriesEndpoint.create(resource);
    }
    updateCategory(resource){
        return this.#categoriesEndpoint.update(resource.id, resource);
    }
    deleteCategory(id){
        return this.#categoriesEndpoint.delete(id);
    }
    createTutorial(resource){
        return this.#tutorialsEndpoint.create(resource);
    }
    updateTutorial(resource){
        return this.#tutorialsEndpoint.update(resource.id, resource);
    }
    deleteTutorial(id){
        return this.#tutorialsEndpoint.delete(id);
    }
}