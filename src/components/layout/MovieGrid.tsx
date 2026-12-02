import { AnimatePresence, motion } from "framer-motion";
import MovieCard from "./MovieCard";
import MovieCardSkeleton from "./MovieCardSkeleton";
import type { MovieGrid } from "../../types/types";

export default function MovieGrid({ movies, isLoading, isError }: MovieGrid) {
  return (
    <motion.div className="flex flex-1 justify-center md:justify-start flex-wrap gap-6">
      <AnimatePresence mode="popLayout">
        {isLoading &&
          Array.from({ length: 8 }).map((_, index) => (
            <MovieCardSkeleton key={index} />
          ))}

        {!isLoading &&
          !isError &&
          movies.map((movie, index) => (
            <MovieCard title={movie.title} movieSelected={false} key={index} />
          ))}
      </AnimatePresence>
    </motion.div>
  );
}
