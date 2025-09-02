import { PostsService } from './posts.service';

describe('PostsService', () => {
  let postsService: PostsService;

  beforeEach(() => {
    postsService = new PostsService();
  });

  describe('.create', () => {
    it('should create a post with an incremental id', () => {
      const post1 = postsService.create({ text: 'Post 1' });
      expect(post1).toEqual({ id: '1', text: 'Post 1' });

      const post2 = postsService.create({ text: 'Post 2' });
      expect(post2).toEqual({ id: '2', text: 'Post 2' });
    });
  });

  describe('.find', () => {
    beforeEach(() => {
      postsService.create({ text: 'Post 1' });
      postsService.create({ text: 'Post 2' });
    });

    it('should find an existing post by id', () => {
      const post = postsService.find('1');
      expect(post).toEqual({ id: '1', text: 'Post 1' });
    });

    it('should return undefined if post does not exist', () => {
      const post = postsService.find('999');
      expect(post).toBeUndefined();
    });
  });

  describe('.findMany', () => {
    const posts = [
      { text: 'Post 1' },
      { text: 'Post 2' },
      { text: 'Post 3' },
      { text: 'Post 4' },
    ];

    beforeEach(() => {
      posts.forEach((post) => postsService.create(post));
    });

    it('should return all posts if called without options', () => {
      const result = postsService.findMany();
      expect(result).toEqual([
        { id: '1', text: 'Post 1' },
        { id: '2', text: 'Post 2' },
        { id: '3', text: 'Post 3' },
        { id: '4', text: 'Post 4' },
      ]);
    });

    it('should return correct posts for skip and limit options', () => {
      const result = postsService.findMany({ skip: 1, limit: 2 });
      expect(result).toEqual([
        { id: '2', text: 'Post 2' },
        { id: '3', text: 'Post 3' },
      ]);
    });

    it('should return correct posts when only skip is provided', () => {
      const result = postsService.findMany({ skip: 2 });
      expect(result).toEqual([
        { id: '3', text: 'Post 3' },
        { id: '4', text: 'Post 4' },
      ]);
    });

    it('should return correct posts when only limit is provided', () => {
      const result = postsService.findMany({ limit: 2 });
      expect(result).toEqual([
        { id: '1', text: 'Post 1' },
        { id: '2', text: 'Post 2' },
      ]);
    });

    it('should return empty array if skip exceeds posts length', () => {
      const result = postsService.findMany({ skip: 10 });
      expect(result).toEqual([]);
    });

    it('should return empty array if limit is zero', () => {
      const result = postsService.findMany({ limit: 0 });
      expect(result).toEqual([]);
    });
  });

  describe('.delete', () => {
    beforeEach(() => {
      postsService.create({ text: 'Post 1' });
      postsService.create({ text: 'Post 2' });
    });

    it('should delete a post by id', () => {
      postsService.delete('1');
      const allPosts = postsService.findMany();
      expect(allPosts).toEqual([{ id: '2', text: 'Post 2' }]);
    });

    it('should do nothing if id does not exist', () => {
      postsService.delete('999');
      const allPosts = postsService.findMany();
      expect(allPosts.length).toBe(2);
    });
  });

  describe('.update', () => {
    beforeEach(() => {
      postsService.create({ text: 'Post 1' });
    });

    it('should update the text of an existing post', () => {
      postsService.update('1', { text: 'Updated Post 1' });
      const post = postsService.find('1');
      expect(post).toEqual({ id: '1', text: 'Updated Post 1' });
    });

    it('should throw an error if post does not exist', () => {
      expect(() => postsService.update('999', { text: 'Does not exist' })).toThrowError('Пост не найден');
    });
  });
});
